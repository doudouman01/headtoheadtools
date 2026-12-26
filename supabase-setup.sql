-- Run this in Supabase SQL Editor (app.supabase.com → SQL Editor)
-- Creates the leads table for HeadToHeadTools email capture

CREATE TABLE IF NOT EXISTS leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  sector TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'lead-magnet',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Policy: allow anonymous inserts only (no read/update/delete from client)
CREATE POLICY "Allow anonymous inserts" ON leads
  FOR INSERT
  WITH CHECK (true);

-- Index for faster lookups
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_sector ON leads(sector);
