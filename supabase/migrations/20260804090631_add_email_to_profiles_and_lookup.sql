/*
# Add email column to profiles and username lookup function

## Purpose
Allows users to sign in with their username instead of email. The frontend
anon-key client cannot query other users' profiles (RLS blocks it), so a
SECURITY DEFINER function safely resolves a username to its email for login.

## Changes
1. Add `email` column to profiles (text, not null).
2. Backfill existing rows from auth.users.
3. Auto-populate email on new signups via the trigger.
4. Add `get_login_email(p_identifier text)` function: if the identifier
   contains '@', returns it as-is; otherwise looks up the email by username.

## Security
- The function is SECURITY DEFINER with a fixed search_path.
- It only returns an email address — no passwords, no session tokens.
- This is the minimum exposure needed to support username-based login.
*/

ALTER TABLE profiles ADD COLUMN IF NOT EXISTS email text NOT NULL DEFAULT '';

-- Backfill from auth.users
DO $$
BEGIN
  UPDATE profiles p
  SET email = u.email
  FROM auth.users u
  WHERE p.id = u.id AND p.email = '';
END $$;

-- Update the trigger function to also store email
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, username, email)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1)),
    NEW.email
  )
  ON CONFLICT (id) DO UPDATE
    SET username = EXCLUDED.username,
        email = EXCLUDED.email;
  RETURN NEW;
END;
$$;

-- Lookup function for username-based login
CREATE OR REPLACE FUNCTION public.get_login_email(p_identifier text)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  v_email text;
BEGIN
  -- If it looks like an email, return it directly
  IF p_identifier LIKE '%@%' THEN
    RETURN p_identifier;
  END IF;

  -- Otherwise look up by username
  SELECT email INTO v_email FROM public.profiles WHERE username = p_identifier LIMIT 1;

  IF v_email IS NULL OR v_email = '' THEN
    RETURN NULL;
  END IF;

  RETURN v_email;
END;
$$;

-- Allow anon to call the lookup function
GRANT EXECUTE ON FUNCTION public.get_login_email(text) TO anon, authenticated;
