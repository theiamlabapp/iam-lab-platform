/**
 * Normalizes the Supabase PostgreSQL URI to use the Transaction Mode pooler (port 6543)
 * in runtime application and Payload CMS code paths when connected via Supabase's pooler host.
 *
 * Supabase's Session Mode pooler (port 5432) caps concurrent clients strictly at 15, which
 * saturates under concurrent serverless Next.js / Vercel traffic (`EMAXCONNSESSION`).
 * Port 6543 supports 200+ concurrent clients seamlessly with `transactionOptions: false`
 * and stateless Drizzle/pg queries.
 */
export function resolveRuntimeDatabaseUri(rawUri?: string): string {
  const cleaned = (rawUri || process.env.DATABASE_URI || "")
    .trim()
    .replace(/^["']|["']$/g, "");
  if (!cleaned) return "";

  try {
    const parsed = new URL(cleaned);
    if (
      parsed.hostname.includes("pooler.supabase.com") &&
      (!parsed.port || parsed.port === "5432")
    ) {
      parsed.port = "6543";
      return parsed.toString();
    }
    return cleaned;
  } catch {
    return cleaned;
  }
}
