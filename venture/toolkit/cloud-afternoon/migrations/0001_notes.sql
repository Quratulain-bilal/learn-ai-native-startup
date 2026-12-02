-- Migration: notes table with row-level security ENABLED and FORCED.
-- The company comes from the transaction-local GUC app.company_id.

CREATE TABLE IF NOT EXISTS notes (
  company_id text NOT NULL,
  body       text NOT NULL
);

ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes FORCE ROW LEVEL SECURITY;

-- USING: what a SELECT may see. WITH CHECK: what an INSERT/UPDATE may write.
-- current_setting(..., true) returns NULL when unset; NULL <> company_id is NULL,
-- so no rows match — a missing company sees nothing, not everything.
CREATE POLICY company_isolation ON notes
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

-- Role for the Worker: NO BYPASSRLS — even the table owner is filtered when FORCE is on.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ledger_worker') THEN
    CREATE ROLE ledger_worker LOGIN;
  END IF;
END $$;

GRANT USAGE ON SCHEMA public TO ledger_worker;
GRANT SELECT, INSERT ON notes TO ledger_worker;

-- Made-up companies only (never real data).
INSERT INTO notes (company_id, body) VALUES
  ('shop-a', 'A paid rent for March'),
  ('shop-a', 'A bought flour 4250'),
  ('shop-b', 'B paid electricity'),
  ('shop-b', 'B refunded customer');
