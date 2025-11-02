import { Container, CssBaseline, ThemeProvider, createTheme, Typography } from "@mui/material";
import { SessionNotesProvider } from "./context/SessionNotesContext";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

const theme = createTheme();

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SessionNotesProvider>
        <Container maxWidth="md" sx={{ py: 4 }}>
          <Typography variant="h5" gutterBottom>Therapist Session Notes</Typography>
          <NoteForm />
          <NoteList />
        </Container>
      </SessionNotesProvider>
    </ThemeProvider>
  );
}
