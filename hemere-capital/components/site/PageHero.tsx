import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type Crumb = { name: string; href?: string };

/**
 * En-tête des pages intérieures, dans le langage de l'accueil :
 * fond crème, titre éditorial, accroche en italique serif, photo arrondie optionnelle.
 */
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
  /** Photo (chemin dans public/) affichée à droite du titre. */
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-brand-cream px-4 pt-32 pb-16 md:px-8 lg:px-page lg:pt-40 lg:pb-24">
      <div className={cn("relative mx-auto max-w-7xl", image && "grid items-end gap-12 lg:grid-cols-12")}>
        <div className={cn(image ? "lg:col-span-7" : "max-w-4xl")}>
          {crumbs.length > 0 && (
            <nav aria-label="Fil d'Ariane" className="anim-fade-up mb-10">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs text-brand-blue-muted">
                <li>
                  <Link href="/" className="hover:text-brand-blue-deep">Accueil</Link>
                </li>
                {crumbs.map((c) => (
                  <li key={c.name} className="flex items-center gap-1.5">
                    <ChevronRight className="h-3 w-3 opacity-60" />
                    {c.href ? (
                      <Link href={c.href} className="hover:text-brand-blue-deep">{c.name}</Link>
                    ) : (
                      <span className="text-brand-blue-deep" aria-current="page">{c.name}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {eyebrow && (
            <p className="anim-fade-up mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand-blue-muted">
              {eyebrow}
            </p>
          )}

          <h1
            style={{ animationDelay: "0.1s" }}
            className="anim-fade-up text-[2.2rem] font-semibold leading-[1.1] tracking-tight text-brand-blue-deep sm:text-5xl lg:text-[3.4rem]"
          >
            {title}
          </h1>

          {tagline && (
            <p
              style={{ animationDelay: "0.25s" }}
              className="anim-fade-up mt-8 max-w-3xl font-accent text-2xl leading-snug text-brand-blue-muted lg:text-[1.75rem]"
            >
              {tagline}
            </p>
          )}
        </div>

        {image && (
          <div
            style={{ animationDelay: "0.15s" }}
            className="anim-unveil relative h-72 overflow-hidden rounded-[2rem] sm:h-96 lg:col-span-5 lg:h-[420px]"
          >
            <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
