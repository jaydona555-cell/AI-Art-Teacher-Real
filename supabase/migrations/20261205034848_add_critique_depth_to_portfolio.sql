/*
# Add critique_depth to portfolio entries

1. Modified Tables
- `portfolio_entries`: new column `critique_depth` (text, not null, default "normal")
  — records which critique depth level (fast / normal / detailed / ultra) the
  user selected when this artwork was analyzed, so history cards can show it.

2. Security
- No policy changes: the table already has RLS enabled with anon+authenticated
  CRUD policies for this single-tenant app. The new column inherits those.
- Table-level INSERT/UPDATE grants already exist, so the new column is writable.

3. Important notes
- Existing rows default to "normal" (the previous behavior for all critiques).
- Safe to re-run (IF NOT EXISTS guard).
*/

ALTER TABLE portfolio_entries ADD COLUMN IF NOT EXISTS critique_depth text NOT NULL DEFAULT 'normal';
