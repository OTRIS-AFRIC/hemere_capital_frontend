export interface Media {
  id: number;
  url: string;
  collection: "featured" | "gallery" | "inline";
  alt: string;
  mime_type: string;
  size: number;
  sort_order: number;
}

export interface Author {
  id?: number;
  name: string;
}

export interface BlogPost {
  // [x: string]: BlogPost;
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  theme?: string | null;
  content: string;
  status: "draft" | "published";
  published_at: string | null;
  created_at: string;
  updated_at: string;
  author?: Author;
  featured_media: Media | null;
  media?: Media[];
  gallery?: Media[];
}

// Pour la structure paginée de l'API publique
export interface PaginatedResponse<T> {
  data: T[];
  meta?: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}