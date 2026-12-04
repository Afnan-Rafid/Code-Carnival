-- CodeCarnival 1.0 (2027) — Supabase PostgreSQL Schema
-- Run this in your Supabase SQL Editor if you want to provision tables manually
-- (or simply point DATABASE_URL to your Supabase Postgres URI and run `npx drizzle-kit push`).

CREATE TABLE IF NOT EXISTS teams (
  id SERIAL PRIMARY KEY,
  team_code TEXT NOT NULL UNIQUE,
  generated_team_id TEXT,
  contest_id TEXT,
  team_name TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  institution TEXT NOT NULL,
  member_count INTEGER NOT NULL,
  fee_amount INTEGER NOT NULL,
  captain_email TEXT NOT NULL UNIQUE,
  supabase_user_id TEXT,
  email_verified BOOLEAN NOT NULL DEFAULT FALSE,
  password_hash TEXT NOT NULL,
  coach_name TEXT,
  coach_email TEXT,
  coach_phone TEXT,
  coach_designation TEXT,
  payment_method TEXT NOT NULL,
  transaction_id TEXT NOT NULL,
  sender_phone TEXT,
  payment_screenshot TEXT,
  payment_status TEXT NOT NULL DEFAULT 'pending',
  registration_status TEXT NOT NULL DEFAULT 'pending',
  admin_notes TEXT,
  agreed_terms BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS team_members (
  id SERIAL PRIMARY KEY,
  team_id INTEGER NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  member_order INTEGER NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  institution TEXT NOT NULL,
  student_id TEXT NOT NULL,
  department TEXT NOT NULL,
  semester_or_class TEXT NOT NULL,
  language TEXT NOT NULL,
  codeforces_handle TEXT,
  github_url TEXT,
  tshirt_size TEXT NOT NULL DEFAULT 'L'
);

CREATE TABLE IF NOT EXISTS announcements (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'info',
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sponsors (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  tier TEXT NOT NULL,
  website TEXT,
  description TEXT,
  logo_text TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS faqs (
  id SERIAL PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'General',
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS email_logs (
  id SERIAL PRIMARY KEY,
  team_id INTEGER REFERENCES teams(id) ON DELETE SET NULL,
  recipient_email TEXT NOT NULL,
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'sent',
  sent_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  is_resolved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS otp_codes (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  code TEXT NOT NULL,
  purpose TEXT NOT NULL DEFAULT 'login',
  attempts INTEGER NOT NULL DEFAULT 0,
  used BOOLEAN NOT NULL DEFAULT FALSE,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
