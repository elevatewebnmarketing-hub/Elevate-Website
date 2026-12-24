-- Outreach CRM (2026-12-11): businesses we reach out to first, and every message sent or received.
-- Run once in the Supabase SQL Editor. Safe to run again.
--
-- Prospect details (emails, phone numbers, socials) live only here, never in the code repository.

create table if not exists prospects (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  key text unique,                          -- stable id used by imports, e.g. "ng-bluehedge-realtors"
  status text not null default 'new',       -- new | drafted | contacted | replied | talking | won | lost | not_interested
  name text not null,
  niche text,                               -- e.g. real estate, solar, dental
  country text,                             -- Nigeria | UK | US | ...
  city text,
  area text,
  website text,
  email text,
  phone text,
  whatsapp text,
  instagram text,
  facebook text,
  linkedin text,
  tiktok text,
  other_links jsonb not null default '[]',  -- [{ label, url }]
  diagnosis text,                           -- what we saw wrong online
  fit text,                                 -- why they can pay (listings, price points, years)
  offer text,                               -- package to pitch, e.g. "Growth Suite N1M"
  score numeric,
  source text,                              -- where we found them
  best_time text,                           -- best local time to reach them
  next_follow_up date,
  notes text,                               -- private notes
  lead_id uuid references leads(id) on delete set null
);
alter table prospects enable row level security;
create index if not exists prospects_status_idx on prospects (status);
create index if not exists prospects_updated_idx on prospects (updated_at desc);
-- 2026-12-24: which campaign a business belongs to, e.g. "uk-dentists-jan". Added separately so
-- running this file again also updates a database that already had the table.
alter table prospects add column if not exists campaign text;
create index if not exists prospects_campaign_idx on prospects (campaign);

create table if not exists outreach_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  prospect_id uuid not null references prospects(id) on delete cascade,
  channel text not null default 'email',    -- email | whatsapp | instagram | facebook | linkedin | phone | other
  direction text not null default 'out',    -- out (we wrote) | in (they wrote)
  status text not null default 'sent',      -- draft | sent | received
  sent_at timestamptz,                      -- when it went or arrived
  to_address text,
  subject text,
  body text not null default '',
  external_ref text                         -- e.g. Gmail thread id, to avoid importing the same message twice
);
alter table outreach_messages enable row level security;
create index if not exists outreach_messages_prospect_idx on outreach_messages (prospect_id, created_at);
create unique index if not exists outreach_messages_ref_idx on outreach_messages (prospect_id, external_ref) where external_ref is not null;
