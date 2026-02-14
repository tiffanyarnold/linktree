DROP POLICY IF EXISTS "Service delete access" ON profiles;
CREATE POLICY "Service delete access"
  ON profiles FOR DELETE
  USING (true);
