// src/hooks/useSessionNotes.ts
import { useCallback, useEffect, useState } from "react";
import { supabase, supabaseUrl, supabaseAnonKey } from "../supabase/client";
import type { SessionNote, NewSessionNote } from "../types";

type State = {
  notes: SessionNote[];
  loading: boolean;
  error: string | null;
};

export function useSessionNotes() {
  const [state, setState] = useState<State>({
    notes: [],
    loading: true,
    error: null,
  });

  const setError = (err: unknown) =>
    setState((s) => ({ ...s, error: err instanceof Error ? err.message : String(err) }));

  const fetchNotes = useCallback(async () => {
    try {
      setState((s) => ({ ...s, loading: true, error: null }));
      const { data, error } = await supabase
        .from("session_notes")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setState((s) => ({ ...s, notes: (data ?? []) as SessionNote[], loading: false }));
    } catch (err) {
      setError(err);
      setState((s) => ({ ...s, loading: false }));
    }
  }, []);

  const createNote = useCallback(async (n: NewSessionNote) => {
    try {
      setState((s) => ({ ...s, error: null }));

      // 1) Validate via Edge Function BEFORE saving
      const res = await fetch(`${supabaseUrl}/functions/v1/validate-session-note`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Supabase Edge Functions typically accept either Authorization or apikey
          Authorization: `Bearer ${supabaseAnonKey}`,
          apikey: supabaseAnonKey,
        },
        body: JSON.stringify(n),
      });

      if (!res.ok) {
        const t = await res.text().catch(() => "");
        throw new Error(`Validation failed (${res.status}): ${t || res.statusText}`);
      }
      const payload = (await res.json()) as { valid: boolean; reason?: string; data?: NewSessionNote };
      if (!payload.valid) throw new Error(payload.reason || "Validation failed");

      // 2) Insert after successful validation
      const { data, error } = await supabase
        .from("session_notes")
        .insert(payload.data ?? n)
        .select()
        .single();

      if (error) throw error;

      const inserted = data as SessionNote;
      setState((s) => ({ ...s, notes: [inserted, ...s.notes] }));
      return inserted;
    } catch (err) {
      setError(err);
      throw err;
    }
  }, []);

  const deleteNote = useCallback(async (id: string) => {
    try {
      const { error } = await supabase.from("session_notes").delete().eq("id", id);
      if (error) throw error;
      setState((s) => ({ ...s, notes: s.notes.filter((n) => n.id !== id) }));
    } catch (err) {
      setError(err);
      throw err;
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  return {
    notes: state.notes,
    loading: state.loading,
    error: state.error,
    fetchNotes,
    createNote,
    deleteNote,
  };
}
