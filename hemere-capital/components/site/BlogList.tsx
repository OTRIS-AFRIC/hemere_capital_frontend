"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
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
              "rounded-full border px-5 py-2.5 text-sm transition-colors",
              theme === t
                ? "border-brand-blue-deep bg-brand-blue-deep text-white"
                : "border-brand-blue-deep/15 text-brand-blue-main hover:border-brand-blue-deep",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-[2rem] bg-brand-cream p-14 text-center font-accent text-xl italic text-brand-blue-muted">
          Aucune publication pour le moment{theme !== "Tous" ? " dans ce thème" : ""}.
        </p>
      ) : (
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <Link
              key={p.id}
              href={`/blog/${p.slug}`}
              className={cn("group flex flex-col", i === 0 && "md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12")}
            >
              <div className={cn("relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[1.75rem] bg-brand-cream", i === 0 && "lg:col-span-7")}>
                {p.featured_media && !isPdf(p.featured_media) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.featured_media.url} alt={p.featured_media.alt ?? ""} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                ) : (
                  <FileText className="h-10 w-10 text-brand-blue-muted/50" />
                )}
              </div>
              <div className={cn("flex flex-1 flex-col pt-6", i === 0 && "lg:col-span-5 lg:pt-0")}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue-muted">
                  {[p.theme, formatDate(p.published_at)].filter(Boolean).join(" · ")}
                </p>
                <h2 className={cn("mt-3 font-semibold leading-snug tracking-tight text-brand-blue-deep transition-colors group-hover:text-brand-blue-main", i === 0 ? "text-2xl lg:text-[2rem]" : "text-xl")}>{p.title}</h2>
                {p.excerpt && <p className="mt-3 line-clamp-3 flex-1 text-sm text-brand-blue-main">{p.excerpt}</p>}
                <span className="mt-6 inline-flex items-center gap-3 text-sm font-semibold text-brand-blue-deep">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-blue-deep/15 transition-all duration-300 group-hover:rotate-45 group-hover:border-brand-blue-deep group-hover:bg-brand-blue-deep group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                  Lire l&apos;article
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
