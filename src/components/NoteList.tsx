// src/components/NoteList.tsx
import { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Typography,
} from "@mui/material";
import { useSessionNotesContext } from "../context/SessionNotesContext";
import type { SessionNote } from "../types";

function truncate(s: string, n = 100) {
  if (!s) return s;
  return s.length > n ? s.slice(0, n) + "..." : s;
}

export default function NoteList() {
  const { notes, loading, error, deleteNote } = useSessionNotesContext();
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const empty = useMemo(() => !loading && notes.length === 0, [loading, notes.length]);

  const onDelete = async () => {
    if (!confirmId) return;
    await deleteNote(confirmId);
    setConfirmId(null);
  };

  if (loading) return <Typography>Loading…</Typography>;
  if (error) return <Alert severity="error">{error}</Alert>;
  if (empty) return <Typography>No notes yet. Create your first note above.</Typography>;

  return (
    <Box>
      <Grid container spacing={2}>
        {notes.map((n: SessionNote) => (
          <Grid item xs={12} md={6} key={n.id}>
            <Card>
              <CardContent>
                <Typography variant="subtitle1" fontWeight="bold">
                  {n.client_name} — {new Date(n.session_date).toLocaleDateString()}
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {truncate(n.quick_notes, 100)}
                </Typography>
                <Typography variant="caption" sx={{ mt: 1, display: "block" }}>
                  Duration: {n.duration_minutes} min
                </Typography>
              </CardContent>
              <CardActions>
                <Button color="error" onClick={() => setConfirmId(n.id)}>Delete</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={!!confirmId} onClose={() => setConfirmId(null)}>
        <DialogTitle>Delete note?</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to permanently delete this note?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmId(null)}>Cancel</Button>
          <Button color="error" onClick={onDelete}>Delete</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
