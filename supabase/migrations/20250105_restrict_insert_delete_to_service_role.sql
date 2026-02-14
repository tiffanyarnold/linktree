DROP POLICY IF EXISTS "Service insert access" ON profiles;
CREATE POLICY "Service insert access"
  ON profiles FOR INSERT
  WITH CHECK (
    (current_setting('request.jwt.claims', true)::json->>'role') = 'service_role'
  );

DROP POLICY IF EXISTS "Service delete access" ON profiles;
CREATE POLICY "Service delete access"
  ON profiles FOR DELETE
  USING (
    (current_setting('request.jwt.claims', true)::json->>'role') = 'service_role'
  );
