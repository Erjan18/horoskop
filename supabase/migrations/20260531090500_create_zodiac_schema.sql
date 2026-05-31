/*
  # Astrology Website Schema

  1. New Tables
    - `profiles`
      - `id` (uuid, references auth.users, primary key)
      - `email` (text)
      - `display_name` (text)
      - `zodiac_sign` (text)
      - `is_admin` (boolean, default false)
      - `created_at` (timestamptz)
    - `zodiac_signs`
      - `id` (uuid, primary key)
      - `name` (text) - Russian name of the sign
      - `slug` (text, unique) - URL slug
      - `date_start` (text) - start date of period
      - `date_end` (text) - end date of period
      - `element` (text) - fire/water/air/earth
      - `planet` (text) - ruling planet
      - `character` (text) - character description
      - `strengths` (text) - strong points
      - `weaknesses` (text) - weak points
      - `compatible_signs` (text[]) - array of compatible sign slugs
      - `symbol` (text) - zodiac symbol/emoji
      - `order_index` (integer) - ordering
      - `created_at` (timestamptz)
    - `horoscopes`
      - `id` (uuid, primary key)
      - `zodiac_sign_id` (uuid, references zodiac_signs)
      - `date` (date) - the horoscope date
      - `content` (text) - horoscope text
      - `category` (text) - love/career/health/general
      - `created_at` (timestamptz)
    - `compatibility`
      - `id` (uuid, primary key)
      - `sign1_id` (uuid, references zodiac_signs)
      - `sign2_id` (uuid, references zodiac_signs)
      - `score` (integer) - 1-100 compatibility percentage
      - `description` (text) - compatibility description
      - `created_at` (timestamptz)
    - `favorites`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `zodiac_sign_id` (uuid, references zodiac_signs)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Public read access for zodiac_signs, horoscopes, compatibility
    - Authenticated users can manage their own favorites and profile
    - Admin users can manage all content
*/

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email text NOT NULL DEFAULT '',
  display_name text NOT NULL DEFAULT '',
  zodiac_sign text NOT NULL DEFAULT '',
  is_admin boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.is_admin = true
    )
  );

-- Zodiac signs table
CREATE TABLE IF NOT EXISTS zodiac_signs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  date_start text NOT NULL DEFAULT '',
  date_end text NOT NULL DEFAULT '',
  element text NOT NULL DEFAULT '',
  planet text NOT NULL DEFAULT '',
  character text NOT NULL DEFAULT '',
  strengths text NOT NULL DEFAULT '',
  weaknesses text NOT NULL DEFAULT '',
  compatible_signs text[] NOT NULL DEFAULT '{}',
  symbol text NOT NULL DEFAULT '',
  order_index integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE zodiac_signs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view zodiac signs"
  ON zodiac_signs FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can insert zodiac signs"
  ON zodiac_signs FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
    )
  );

CREATE POLICY "Admins can update zodiac signs"
  ON zodiac_signs FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
    )
  );

CREATE POLICY "Admins can delete zodiac signs"
  ON zodiac_signs FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Horoscopes table
CREATE TABLE IF NOT EXISTS horoscopes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  zodiac_sign_id uuid NOT NULL REFERENCES zodiac_signs(id) ON DELETE CASCADE,
  date date NOT NULL DEFAULT CURRENT_DATE,
  content text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'general',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE horoscopes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view horoscopes"
  ON horoscopes FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can insert horoscopes"
  ON horoscopes FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
    )
  );

CREATE POLICY "Admins can update horoscopes"
  ON horoscopes FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
    )
  );

CREATE POLICY "Admins can delete horoscopes"
  ON horoscopes FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Compatibility table
CREATE TABLE IF NOT EXISTS compatibility (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sign1_id uuid NOT NULL REFERENCES zodiac_signs(id) ON DELETE CASCADE,
  sign2_id uuid NOT NULL REFERENCES zodiac_signs(id) ON DELETE CASCADE,
  score integer NOT NULL DEFAULT 50,
  description text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(sign1_id, sign2_id)
);

ALTER TABLE compatibility ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view compatibility"
  ON compatibility FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can insert compatibility"
  ON compatibility FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
    )
  );

CREATE POLICY "Admins can update compatibility"
  ON compatibility FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
    )
  );

CREATE POLICY "Admins can delete compatibility"
  ON compatibility FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Favorites table
CREATE TABLE IF NOT EXISTS favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  zodiac_sign_id uuid NOT NULL REFERENCES zodiac_signs(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(user_id, zodiac_sign_id)
);

ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own favorites"
  ON favorites FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own favorites"
  ON favorites FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own favorites"
  ON favorites FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create a trigger to auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, display_name)
  VALUES (new.id, new.email, COALESCE(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)));
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
