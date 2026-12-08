import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";

export type Crumb = { name: string; href?: string };

export function PageHero({
  eyebrow,
  title,
  tagline,
  crumbs = [],
  image,
}: {
  eyebrow?: string;
  title: string;
  tagline?: string;
  crumbs?: Crumb[];
  /** Photo de fond (chemin dans public/), assombrie pour la lisibilité du titre. */
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-brand-blue-deep px-4 pt-40 pb-20 md:px-8 lg:px-page lg:pt-48 lg:pb-28">
      {image && (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-brand-blue-deep/80" />
        </>
      )}
      {/* Bande stylisée (décor) */}
      <div className="pointer-events-none absolute top-1/2 -right-20 h-40 w-[60%] -translate-y-1/2 -rotate-6 bg-brand-yellow/5" />
      <div className="relative mx-auto max-w-7xl">
        {crumbs.length > 0 && (
          <nav aria-label="Fil d'Ariane" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1 text-xs text-white/50">
              <li>
                <Link href="/" className="hover:text-brand-yellow">Accueil</Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.name} className="flex items-center gap-1">
                  <ChevronRight className="h-3 w-3" />
                  {c.href ? (
                    <Link href={c.href} className="hover:text-brand-yellow">{c.name}</Link>
                  ) : (
                    <span className="text-white/80" aria-current="page">{c.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <FadeIn>
          {eyebrow && (
            <div className="mb-6 inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-brand-yellow" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-yellow">{eyebrow}</span>
            </div>
          )}
          <h1 className="max-w-4xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">{title}</h1>
          {tagline && (
            <p className="mt-6 max-w-3xl font-accent text-xl text-brand-yellow/90 lg:text-2xl">{tagline}</p>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
