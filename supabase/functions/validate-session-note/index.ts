import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Authorization, Content-Type, apikey, X-Client-Info",
};

function jsonResponse(data: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function isValidSessionDate(dateStr: string): { valid: boolean; reason?: string } {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return { valid: false, reason: "session_date must be in YYYY-MM-DD format" };
  }

  const parsed = new Date(dateStr);
  if (isNaN(parsed.getTime())) {
    return { valid: false, reason: "session_date is not a valid calendar date" };
  }

  const today = new Date();
  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(today.getFullYear() - 1);

  // remove time for precise comparison
  parsed.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  oneYearAgo.setHours(0, 0, 0, 0);

  if (parsed > today) {
    return { valid: false, reason: "session_date cannot be in the future" };
  }
  if (parsed < oneYearAgo) {
    return { valid: false, reason: "session_date cannot be older than 1 year" };
  }

  return { valid: true };
}

serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { client_name, session_date, quick_notes, duration_minutes } = body ?? {};

    if (!client_name || typeof client_name !== "string") {
      return jsonResponse({ valid: false, reason: "client_name is required" }, 400);
    }

    // 🔍 Validate session_date with logic above
    const dateCheck = isValidSessionDate(session_date);
    if (!dateCheck.valid) {
      return jsonResponse({ valid: false, reason: dateCheck.reason }, 400);
    }

    if (!quick_notes || typeof quick_notes !== "string" || quick_notes.length > 500) {
      return jsonResponse({ valid: false, reason: "quick_notes required and <= 500 chars" }, 400);
    }

    const d = Number(duration_minutes);
    if (!Number.isFinite(d) || d < 15 || d > 120) {
      return jsonResponse({ valid: false, reason: "duration_minutes must be 15–120" }, 400);
    }

    return jsonResponse({
      valid: true,
      data: {
        client_name: client_name.trim(),
        session_date,
        quick_notes: quick_notes.trim(),
        duration_minutes: d,
      },
    });
  } catch (error) {
    return jsonResponse(
      { valid: false, error: "Invalid JSON payload or internal error", details: String(error) },
      400
    );
  }
});
