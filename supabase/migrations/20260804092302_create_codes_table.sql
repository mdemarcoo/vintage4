/*
# Create codes table for user redeemable codes

## Purpose
Stores redeemable codes linked to purchases. Each code belongs to a user and
references a product. Status tracks whether the code is still available or
already redeemed in-game. This migration only creates the structure — no codes
are generated yet.

## New Tables

### codes
- `id` (uuid, PK)
- `user_id` (uuid, not null, defaults to auth.uid()) — owner
- `code` (text, not null) — the redeemable code string
- `product_name` (text, not null) — name of the product the code is for
- `status` (text, not null, default 'available') — available / redeemed
- `created_at` (timestamptz) — creation date

## Security
- RLS enabled on codes.
- Users can only read their own codes (SELECT scoped to auth.uid()).
- INSERT scoped to authenticated owner (for future admin/edge function use).
- No UPDATE or DELETE policies yet — codes are immutable from the client.

## Notes
1. Codes are not generated automatically in this phase.
2. The table is ready for the next phase where codes will be created on
   purchase completion.
*/

CREATE TABLE IF NOT EXISTS codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  code text NOT NULL,
  product_name text NOT NULL,
  status text NOT NULL DEFAULT 'available',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE codes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "codes_select_own" ON codes;
CREATE POLICY "codes_select_own"
ON codes FOR SELECT
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "codes_insert_own" ON codes;
CREATE POLICY "codes_insert_own"
ON codes FOR INSERT
TO authenticated WITH CHECK (auth.uid() = user_id);
