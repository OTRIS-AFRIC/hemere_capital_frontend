"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { BLOG_THEMES, formatDate, isPdf, type PostSummary } from "@/lib/blog";
import { cn } from "@/lib/utils";

export function BlogList({ posts }: { posts: PostSummary[] }) {
  const [theme, setTheme] = useState<string>("Tous");
  const visible = theme === "Tous" ? posts : posts.filter((p) => p.theme === theme);

  return (
    <div>
      <div className="mb-12 flex flex-wrap gap-2" role="group" aria-label="Filtrer par thème">
        {["Tous", ...BLOG_THEMES].map((t) => (
          <button
            key={t}
            onClick={() => setTheme(t)}
            aria-pressed={theme === t}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              theme === t
                ? "border-brand-blue-deep bg-brand-blue-deep text-white"
                : "border-brand-blue-light/40 text-brand-blue-main hover:border-brand-yellow-dark",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-brand-blue-light/50 p-12 text-center text-brand-blue-muted">
          Aucune publication pour le moment{theme !== "Tous" ? " dans ce thème" : ""}.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <Link key={p.id} href={`/blog/${p.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border border-brand-blue-light/25 transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="relative flex aspect-[16/9] items-center justify-center bg-brand-blue-deep/[0.06]">
                {p.featured_media && !isPdf(p.featured_media) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.featured_media.url} alt={p.featured_media.alt ?? ""} className="h-full w-full object-cover" />
                ) : (
                  <FileText className="h-10 w-10 text-brand-blue-light" />
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-blue-muted">
                  {[p.theme, formatDate(p.published_at)].filter(Boolean).join(" · ")}
                </p>
                <h2 className="mt-3 text-lg font-semibold text-brand-blue-deep">{p.title}</h2>
                {p.excerpt && <p className="mt-3 line-clamp-3 flex-1 text-sm text-brand-blue-main">{p.excerpt}</p>}
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue-deep">
                  Lire <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
