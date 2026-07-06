-- Run this in your Supabase SQL Editor

-- 1. Create Projects Table
DROP TABLE IF EXISTS projects;
CREATE TABLE IF NOT EXISTS projects (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  category text NOT NULL,
  status text NOT NULL,
  url text,
  image_url text,
  description text,
  badge_text text,
  badge_color text,
  link_text text,
  tags text[],
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Skills Table
CREATE TABLE IF NOT EXISTS skills (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  level text NOT NULL,
  is_visible boolean DEFAULT true,
  icon text,
  color text,
  proficiency integer,
  description text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create Profile Table
CREATE TABLE IF NOT EXISTS profile (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  display_name text,
  avatar_url text,
  academic_status text,
  bio text,
  github_url text,
  linkedin_url text,
  twitter_url text,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Note: Since we are using an Express backend with a Service Role key, 
-- we don't necessarily need RLS policies enabled for these tables to work.
-- However, if you plan to query directly from the frontend later, you should enable RLS.

-- 4. Create Analytics Events Table
CREATE TABLE IF NOT EXISTS analytics_events (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  event_type text NOT NULL, -- e.g., 'page_view', 'project_click'
  event_data jsonb,         -- flexible payload (e.g., project_id, path)
  session_id text,          -- to group events by user session
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Create Inquiries Table
CREATE TABLE IF NOT EXISTS inquiries (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  status text DEFAULT 'new', -- 'new', 'read', 'replied'
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);
-- 6. Create Highlights Table
CREATE TABLE IF NOT EXISTS highlights (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  subtitle text NOT NULL,
  icon text NOT NULL,
  color text DEFAULT 'primary',
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);
