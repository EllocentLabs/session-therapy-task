// src/components/NoteForm.tsx
import { useState, useMemo } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
  Alert,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import type { NewSessionNote } from "../types";
import { useSessionNotesContext } from "../context/SessionNotesContext";

const initial: NewSessionNote = {
  client_name: "",
  session_date: "",
  quick_notes: "",
  duration_minutes: 30,
};

export default function NoteForm() {
  const { createNote } = useSessionNotesContext();
  const [form, setForm] = useState<NewSessionNote>(initial);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Date bounds aligned with server validation:
  // - no future dates
  // - not older than 1 year
  const { maxDate, minDate } = useMemo(() => {
    const today = new Date();
    const start = new Date();
    start.setFullYear(today.getFullYear() - 1);
    // strip time for safety
    today.setHours(0, 0, 0, 0);
    start.setHours(0, 0, 0, 0);
    return { maxDate: today, minDate: start };
  }, []);

  const onChangeField = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({
      ...f,
      [name]: name === "duration_minutes" ? Number(value) : value,
    }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await createNote(form);
      setForm(initial);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Add a session note
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={onSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Client name"
              name="client_name"
              value={form.client_name}
              onChange={onChangeField}
              required
              fullWidth
            />

            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label="Session date"
                value={form.session_date ? new Date(form.session_date) : null}
                minDate={minDate}
                maxDate={maxDate}
                onChange={(date) => {
                  if (date instanceof Date && !isNaN(date.getTime())) {
                    const iso = date.toISOString().split("T")[0]; // YYYY-MM-DD
                    setForm((f) => ({ ...f, session_date: iso }));
                  } else {
                    setForm((f) => ({ ...f, session_date: "" }));
                  }
                }}
                slotProps={{
                  textField: {
                    required: true,
                    fullWidth: true,
                    helperText: form.session_date ? "" : "Select a valid date (last 1 year, not future).",
                  },
                }}
              />
            </LocalizationProvider>

            <TextField
              label="Quick notes (max 500)"
              name="quick_notes"
              value={form.quick_notes}
              onChange={onChangeField}
              multiline
              inputProps={{ maxLength: 500 }}
              required
              fullWidth
            />

            <TextField
              label="Duration (minutes, 15–120)"
              name="duration_minutes"
              type="number"
              value={String(form.duration_minutes)}
              onChange={onChangeField}
              inputProps={{ min: 15, max: 120 }}
              required
              fullWidth
            />

            <Box>
              <Button type="submit" variant="contained" disabled={submitting}>
                {submitting ? "Saving..." : "Save note"}
              </Button>
            </Box>
          </Stack>
        </Box>
      </CardContent>
    </Card>
  );
}
