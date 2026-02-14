ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access" ON profiles;
CREATE POLICY "Public read access"
  ON profiles FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Service insert access" ON profiles;
CREATE POLICY "Service insert access"
  ON profiles FOR INSERT
  WITH CHECK (true);
