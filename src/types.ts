  export type SessionNote = {
    id: string;
    client_name: string;
    session_date: string; // ISO yyyy-mm-dd
    quick_notes: string;  // <= 500 chars
    duration_minutes: number; // 15..120
    created_at?: string;
  };

export type NewSessionNote = Omit<SessionNote, "id" | "created_at">;
