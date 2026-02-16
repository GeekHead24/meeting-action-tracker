# Meeting Action Items Tracker

An AI-powered web application that extracts, manages, and tracks action items from meeting transcripts.

This project was built as part of a backend engineering assignment and demonstrates **LLM integration, database persistence, and full CRUD functionality** in a production-ready web app.

---

##  Features

- Paste a **meeting transcript** and automatically extract:
  - Task description
  - Owner
  - Due date
- **Mark tasks as done**
- **Delete action items**
- Persistent storage using **Supabase Postgres**
- View **last 5 processed transcripts**
- **System status page** showing:
  - Backend health
  - Database connectivity
  - LLM configuration
- Fully deployable **live web application**

---

##  AI Integration

The app uses **OpenAI GPT-4o-mini** to:

- Understand natural language meeting transcripts  
- Identify structured action items  
- Return strict JSON for reliable backend processing  

This demonstrates a practical **LLM → structured data → database workflow**.

---

##  Tech Stack

**Frontend**
- Next.js 16 (App Router)
- React
- Tailwind CSS

**Backend**
- Next.js API Routes (Node.js runtime)
- RESTful endpoints for extraction & CRUD

**Database**
- Supabase Postgres
- Row Level Security (RLS) with policies

**AI**
- OpenAI API (`gpt-4o-mini`)

**Deployment**
- Vercel (production hosting)

---

##  Project Structure

```
src/
  app/
    api/
      extract/        # LLM extraction endpoint
      items/[id]/     # PATCH (mark done) & DELETE
      history/        # Last 5 transcripts
    status/           # System health page
    page.tsx          # Main UI
  lib/
    supabase.ts       # Supabase client
```

---

##  Environment Variables

Create a `.env.local` file using:

```
OPENAI_API_KEY=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Never commit real secrets.  
Use `.env.example` for reference.

---

## ▶ Running Locally

```bash
npm install
npm run dev
```

Open in browser:

```
http://localhost:3000
```

---

##  Functional Testing Checklist

- Extract action items from transcript  
- Rows saved in **Supabase → action_items**  
- **Done** updates `done = true` in DB  
- **Delete** removes row from DB  
- **History** shows last 5 transcripts  
- **/status** page shows healthy system  

---

##  Live Deployment

Deployed on **Vercel**:

```

---

##  Engineering Highlights

- Reliable **LLM JSON extraction pipeline**
- Proper **error handling & validation**
- Secure **environment variable usage**
- Database-level **RLS policy management**
- Clean **separation of frontend, API, and data layers**

---

##  Author

**Palak**

Backend-focused developer skilled in:

- Node.js / Next.js
- REST APIs & databases
- AI/LLM integrations
- Production deployments

---


