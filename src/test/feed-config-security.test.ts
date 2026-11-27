// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const migration = readFileSync("drizzle/migrations/0000_restrict_feed_config_writes_to_admin.sql", "utf8");
const grants = readFileSync("drizzle/migrations/0001_limit_role_table_privileges.sql", "utf8");

describe("feed configuration access rules", () => {
  it("requires an administrator for inserts", () => {
    expect(migration).toMatch(/ALTER POLICY "Authenticated users can insert feed configs"[^;]+TO authenticated\s+WITH CHECK \(\(SELECT public\.has_role\(\(SELECT auth\.uid\(\)\), 'admin'\)\)\)/);
  });
  it("checks administrator access on both old and new rows for updates", () => {
    expect(migration).toMatch(/ALTER POLICY "Authenticated users can update feed configs"[^;]+TO authenticated\s+USING \(\(SELECT public\.has_role\(\(SELECT auth\.uid\(\)\), 'admin'\)\)\)\s+WITH CHECK \(\(SELECT public\.has_role\(\(SELECT auth\.uid\(\)\), 'admin'\)\)\)/);
  });
  it("does not allow users to assign their own roles", () => {
    expect(grants).toContain("REVOKE ALL ON TABLE public.user_roles FROM anon, authenticated;");
    expect(grants).toContain("GRANT SELECT ON TABLE public.user_roles TO authenticated;");
    expect(grants).not.toMatch(/GRANT (?:ALL|INSERT|UPDATE|DELETE)[^;]+TO authenticated/);
    expect(migration).toContain("USING (user_id = (SELECT auth.uid()))");
  });
  it("preserves public feed reads without altering other tables' policies", () => {
    expect(migration).toContain("GRANT SELECT ON public.division_feed_configs TO anon, authenticated;");
    expect(migration).not.toMatch(/(?:ALTER|DROP) POLICY[^;]+ON public\.(episodes|newsletter_subscribers)/);
  });
});