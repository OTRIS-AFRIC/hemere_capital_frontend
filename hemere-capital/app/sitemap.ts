import type { MetadataRoute } from "next";
import { content, FOCUS_PAGES } from "@/lib/site";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hemere-capital.fr";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/a-propos",
    "/vos-objectifs",
    ...content.objectifs.map((o) => `/vos-objectifs/${o.slug}`),
    "/nos-expertises",
    ...FOCUS_PAGES.map((f) => `/nos-expertises/${f.slug}`),
    "/nos-solutions",
    ...content.solutions.flatMap((c) => [`/nos-solutions/${c.slug}`, ...c.products.map((p) => `/nos-solutions/${c.slug}/${p.slug}`)]),
    "/blog",
    "/contact",
    "/espace-client",
    "/mentions-legales",
    "/politique-de-confidentialite",
  ];
  return paths.map((p) => ({ url: `${BASE}${p}` }));
}
