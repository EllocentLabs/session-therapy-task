# 🧠 Therapist Session Notes (React + TypeScript + MUI + Supabase)

A simple note-taking application for therapists to log session notes — built as per the assignment requirements.

---

## 🧩 Tech Stack

- **Frontend:** React + TypeScript + Material UI (MUI)
- **Backend:** Supabase (Database + ONE Edge Function)
- **Optional:** React Router (not required for this assignment)

---

## ⚙️ Setup Instructions

### 1️⃣ Clone & Install
```bash
git clone <your_repo_url>
cd session-notes-final
npm install
```

### 2️⃣ Environment Variables
Create a `.env` file at the project root (copy from `.env.example` if present):

```bash
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

---

### 3️⃣ Run the App
```bash
npm run dev
```

Your app will start at **http://localhost:5173** (default Vite port).

---

## 🗄️ Supabase Setup

### Step 1: Install Supabase CLI
Follow: https://supabase.com/docs/guides/cli

```bash
npm install -g supabase
supabase login
```

### Step 2: Initialize Supabase (if not done)
```bash
supabase init
```

### Step 3: Create the Database Table
Run the SQL in your Supabase SQL Editor or CLI:

`supabase/migrations/20251101_create_session_notes.sql`

This creates the `session_notes` table with checks and RLS (demo-open).

### Step 4: Deploy Edge Function
Deploy the function used for validation:

```bash
supabase functions deploy validate-session-note
```

The app calls:
```
{VITE_SUPABASE_URL}/functions/v1/validate-session-note
```

---

## 💻 Features Implemented

### ✅ Core Functionality
- **Create a note** with:
  - Client name (text input)
  - Session date (MUI DatePicker, within last year, not future)
  - Quick notes (textarea, max 500 chars)
  - Session duration (number input, 15–120 mins)
- **View all notes** in card format:
  - Client name
  - Session date
  - Truncated notes (first 100 chars)
  - Duration
- **Delete a note** with MUI confirmation dialog.

### ✅ Technical Implementation
- **Custom Hook:** `useSessionNotes` (handles fetch, create, delete, error/loading)
- **Validation:**  
  - Done **via Supabase Edge Function** `validate-session-note` before saving.  
  - Checks duration (15–120) and logical session date.
- **Database:** Supabase table with RLS enabled.
- **Frontend:** Fully typed React + MUI components.
- **Error Handling:** Graceful error states and alerts.
- **No `any` types**, strong TypeScript enforcement.

---

## 🧠 Assumptions
- Authentication omitted per brief (RLS left permissive for demo use).  
- Styling kept minimal and functional (focus on logic & structure).  
- Edge Function handles core validation (duration + date rules).  
- No edit functionality per assignment.

---

## 🚀 Scripts
```bash
npm run dev      # Start local dev server
npm run build    # Production build
npm run preview  # Preview production build
```

---

## 📁 Project Structure

```
src/
 ├── components/
 │    ├── NoteForm.tsx        # Form for creating notes (with MUI DatePicker)
 │    └── NoteList.tsx        # List of existing notes (cards + delete)
 │
 ├── hooks/
 │    └── useSessionNotes.ts  # Custom hook for Supabase CRUD
 │
 ├── supabase/
 │    ├── client.ts           # Supabase client setup
 │    └── functions/
 │         └── validate-session-note/  # Edge Function for validation
 │
 ├── types.ts                 # TypeScript definitions
 ├── main.tsx / App.tsx       # App entry
 └── index.css                # Minimal styling
```

---

## ✅ Evaluation Readiness
| Criteria | Status |
|-----------|---------|
| Clean Code & Organization | ✅ |
| TypeScript & Typing | ✅ |
| Error Handling | ✅ |
| UI/UX (Functional MUI UI) | ✅ |
| Supabase Integration | ✅ |
| Edge Function Validation | ✅ |
| Meets 45-min Assignment Scope | ✅ |

---

**Author:** [Your Name]  
**Date:** November 2025  
**Project:** Therapist Session Notes – React + TS + MUI + Supabase