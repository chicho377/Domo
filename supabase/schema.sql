-- ============================================
-- Domo del Bosque — Supabase Schema
-- Run this in your Supabase SQL editor
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Reservations
CREATE TABLE IF NOT EXISTS reservations (
  id            UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  guest_name    TEXT NOT NULL,
  guest_email   TEXT NOT NULL,
  guest_phone   TEXT NOT NULL,
  check_in      DATE NOT NULL,
  check_out     DATE NOT NULL,
  guests        INTEGER NOT NULL DEFAULT 2,
  total_price   NUMERIC(10, 2) NOT NULL,
  status        TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  notes         TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Blocked dates
CREATE TABLE IF NOT EXISTS blocked_dates (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  date        DATE NOT NULL UNIQUE,
  reason      TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Pricing (for future use)
CREATE TABLE IF NOT EXISTS pricing (
  id                UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name              TEXT NOT NULL,
  price_per_night   NUMERIC(10, 2) NOT NULL DEFAULT 120,
  weekend_price     NUMERIC(10, 2) NOT NULL DEFAULT 150,
  min_nights        INTEGER NOT NULL DEFAULT 1,
  is_active         BOOLEAN DEFAULT true
);

INSERT INTO pricing (name, price_per_night, weekend_price, min_nights)
VALUES ('Tarifa estándar', 120, 150, 1)
ON CONFLICT DO NOTHING;

-- Row Level Security
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE blocked_dates ENABLE ROW LEVEL SECURITY;
ALTER TABLE pricing ENABLE ROW LEVEL SECURITY;

-- Public can INSERT reservations (guests booking)
CREATE POLICY "Anyone can create reservations" ON reservations
  FOR INSERT WITH CHECK (true);

-- Public can read confirmed reservations (to show blocked dates on calendar)
CREATE POLICY "Public read confirmed reservations" ON reservations
  FOR SELECT USING (status = 'confirmed');

-- Service role bypasses RLS (used in API routes with SERVICE_ROLE_KEY)
-- All operations on blocked_dates are through service role
CREATE POLICY "Service role access blocked_dates" ON blocked_dates
  FOR ALL USING (true);

CREATE POLICY "Public read pricing" ON pricing
  FOR SELECT USING (is_active = true);
