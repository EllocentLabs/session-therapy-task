# Therapist Session Notes (React + TS + MUI + Supabase)

Simple note-taking app per the assignment.

## Tech
- React + TypeScript + Material UI
- Supabase (DB + ONE Edge Function)
- Optional React Router (not required)

## Setup
```bash
npm install
cp .env.example .env
# put your values
# VITE_SUPABASE_URL=...
# VITE_SUPABASE_ANON_KEY=...

npm run dev
```

## Supabase
1) Install CLI (if needed): https://supabase.com/docs/guides/cli
2) Init project (creates `supabase/`): `supabase init`
3) Apply schema (SQL): open `supabase/migrations/20251101_create_session_notes.sql` in SQL editor and run it (or use migrations).
4) Deploy edge function:
```bash
supabase functions deploy validate-session-note
```
The app calls: `{VITE_SUPABASE_URL}/functions/v1/validate-session-note`

## What’s implemented
- Create note with fields
- List notes (card/list) showing client, date, first 100 chars, duration
- Delete with confirmation dialog
- Custom hook `useSessionNotes` (loading/error states)
- Edge function validation for duration (15–120) BEFORE saving
- Strong TS types, no `any`
- MUI components

## Assumptions
- Auth omitted per brief; RLS is permissive for demo
- Styling is minimal and functional
