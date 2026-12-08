import { API_URL } from "@/lib/site";

export const BLOG_THEMES = [
  "Fiscalité",
  "Placements financiers",
  "Immobilier",
  "Retraite",
  "Transmission",
  "Chef d'entreprise & Profession libérale",
  "Luxembourg",
] as const;

export type Media = { id: number; url: string; alt?: string | null; mime_type?: string | null };

export type PostSummary = {
  id: number;
  title: string;
  slug: string;
  excerpt?: string | null;
  published_at?: string | null;
  /** Thème de l'article (champ à ajouter côté API ; absent = visible uniquement dans « Tous »). */
  theme?: string | null;
  featured_media?: Media | null;
};

export type Post = PostSummary & { content: string; gallery?: Media[] };

const REVALIDATE = 300;

export async function fetchPosts(): Promise<PostSummary[]> {
  try {
    const res = await fetch(`${API_URL}/api/blog/posts?per_page=100`, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return [];
    const body = await res.json();
    return (body.data ?? []) as PostSummary[];
  } catch {
    return [];
  }
}

export async function fetchPost(slug: string): Promise<Post | null> {
  try {
    const res = await fetch(`${API_URL}/api/blog/posts/${encodeURIComponent(slug)}`, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return null;
    const body = await res.json();
    return (body.data ?? body) as Post;
  } catch {
    return null;
  }
}

export const formatDate = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : "";

export const isPdf = (m?: Media | null) => !!m && (m.mime_type === "application/pdf" || m.url.toLowerCase().endsWith(".pdf"));
