import { createContext, useContext, PropsWithChildren } from "react";
import { useSessionNotes } from "../hooks/useSessionNotes";
import type { SessionNote, NewSessionNote } from "../types";

type Ctx = {
  notes: SessionNote[];
  loading: boolean;
  error: string | null;
  fetchNotes: () => Promise<void> | void;
  createNote: (n: NewSessionNote) => Promise<SessionNote>;
  deleteNote: (id: string) => Promise<void>;
};

const SessionNotesContext = createContext<Ctx | null>(null);

export function SessionNotesProvider({ children }: PropsWithChildren) {
  const value = useSessionNotes();
  return (
    <SessionNotesContext.Provider value={value as unknown as Ctx}>
      {children}
    </SessionNotesContext.Provider>
  );
}

export function useSessionNotesContext() {
  const ctx = useContext(SessionNotesContext);
  if (!ctx) throw new Error("useSessionNotesContext must be used within SessionNotesProvider");
  return ctx;
}
