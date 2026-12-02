import type { MetadataRoute } from "next";
import { queryWithRetry } from "@/lib/dbPool";
import { SITE_URL } from "@/lib/seo";

const PUBLIC_ROUTES: Array<{
  path: string;
  slug?: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", slug: "home", changeFrequency: "weekly", priority: 1.0 },
  { path: "/for-organisations", slug: "for-organisations", changeFrequency: "weekly", priority: 0.9 },
  { path: "/for-professionals", slug: "for-professionals", changeFrequency: "weekly", priority: 0.9 },
  { path: "/books", slug: "books", changeFrequency: "weekly", priority: 0.9 },
  { path: "/talent-and-partnerships", slug: "talent-and-partnerships", changeFrequency: "monthly", priority: 0.85 },
  { path: "/about", slug: "about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", slug: "contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.4 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.4 },
  { path: "/cookies", changeFrequency: "yearly", priority: 0.4 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const updatedBySlug = new Map<string, Date>();

  try {
    const res = await queryWithRetry(
      `SELECT slug, updated_at FROM pages WHERE status = 'published' OR status IS NULL;`,
      undefined,
      "sitemap"
    );
    if (res?.rows) {
      for (const row of res.rows) {
        if (row.slug && row.updated_at) {
          const parsed = new Date(row.updated_at);
          if (!Number.isNaN(parsed.getTime())) {
            updatedBySlug.set(String(row.slug), parsed);
          }
        }
      }
    }
  } catch {
    // Fallback cleanly to current build/runtime timestamp
  }

  const now = new Date();

  return PUBLIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path === "/" ? "" : route.path}`,
    lastModified: (route.slug && updatedBySlug.get(route.slug)) || now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
