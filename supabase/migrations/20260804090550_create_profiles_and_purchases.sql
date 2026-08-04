/*
# Create profiles and purchases tables for user accounts

## Purpose
Supports email/password authentication with Supabase Auth. Each user gets a
profile row (auto-created on signup) storing their display name. Purchases
table tracks store orders so users can see their purchase history.

## New Tables

### profiles
- `id` (uuid, PK, references auth.users) — 1:1 with the auth user
- `username` (text, not null) — display name chosen at signup
- `created_at` (timestamptz) — account creation date

### purchases
- `id` (uuid, PK)
- `user_id` (uuid, not null, defaults to auth.uid()) — owner
- `item_name` (text, not null) — name of the store item
- `price` (text, not null) — price at time of purchase
- `category` (text, not null) — blindados / motos / bandas
- `status` (text, not null, default 'pending') — pending / completed
- `created_at` (timestamptz) — purchase date

## Security
- RLS enabled on both tables.
- profiles: users can read and update only their own profile row.
- purchases: users can read only their own purchases. Inserts are handled
  by the frontend (authenticated), scoped to auth.uid().

## Notes
1. A trigger auto-creates a profile row when a new auth user signs up.
2. The profile trigger copies the username from raw_user_meta_data.
3. Email confirmation stays OFF (Supabase default for this project).
*/

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "profiles_select_own" ON profiles;
CREATE POLICY "profiles_select_own"
ON profiles FOR SELECT
TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_update_own" ON profiles;
CREATE POLICY "profiles_update_own"
ON profiles FOR UPDATE
TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- Purchases table
CREATE TABLE IF NOT EXISTS purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  item_name text NOT NULL,
  price text NOT NULL,
  category text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "purchases_select_own" ON purchases;
CREATE POLICY "purchases_select_own"
ON purchases FOR SELECT
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "purchases_insert_own" ON purchases;
CREATE POLICY "purchases_insert_own"
ON purchases FOR INSERT
TO authenticated WITH CHECK (auth.uid() = user_id);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, username)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1))
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
