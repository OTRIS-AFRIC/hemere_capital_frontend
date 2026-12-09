import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { CATEGORY_IMAGES, content, firstSentence } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Nos solutions | HEMERE CAPITAL",
  description: "Placements financiers, immobilier, non coté et private equity, protection et prévoyance.",
};

/** Une palette par carte : les cartes se recouvrent au défilement, le contraste marque le passage. */
const THEMES = [
  { card: "bg-white ring-1 ring-brand-blue-deep/10", title: "text-brand-blue-deep", text: "text-brand-blue-main", muted: "text-brand-blue-muted", line: "border-brand-blue-deep/10", row: "hover:bg-brand-cream", pill: "bg-brand-blue-deep text-white" },
  { card: "bg-brand-blue-deep", title: "text-white", text: "text-white/75", muted: "text-white/50", line: "border-white/10", row: "hover:bg-white/5", pill: "bg-brand-yellow text-brand-blue-deep" },
  { card: "bg-[#EADFC9]", title: "text-brand-blue-deep", text: "text-brand-blue-main", muted: "text-brand-blue-deep/50", line: "border-brand-blue-deep/10", row: "hover:bg-white/40", pill: "bg-brand-blue-deep text-white" },
  { card: "bg-brand-blue-main", title: "text-white", text: "text-white/75", muted: "text-white/50", line: "border-white/15", row: "hover:bg-white/5", pill: "bg-brand-yellow text-brand-blue-deep" },
];

export default function SolutionsPage() {
  const cats = content.solutions;
  return (
    <>
      <PageHero
        eyebrow="Nos solutions"
        title="Des solutions sélectionnées au service de votre stratégie"
        tagline="La solution suit la stratégie, jamais l'inverse."
        crumbs={[{ name: "Nos solutions" }]}
      />

      {/* Sommaire des catégories */}
      <nav aria-label="Catégories de solutions" className="bg-brand-cream px-3 pb-12 sm:px-4 md:px-8 lg:px-page lg:pb-16">
        <ol className="mx-auto grid max-w-7xl grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {cats.map((c, i) => (
            <li key={c.slug}>
              <a
                href={`#${c.slug}`}
                className="group flex h-full flex-col justify-between gap-6 rounded-[1.5rem] bg-white/70 p-4 transition-colors duration-300 hover:bg-brand-blue-deep sm:p-5 lg:p-6"
              >
                <span className="flex items-center justify-between">
                  <span className="font-accent text-lg text-brand-yellow-dark group-hover:text-brand-yellow">0{i + 1}</span>
                  <ArrowDown className="h-4 w-4 text-brand-blue-muted transition-all duration-300 group-hover:translate-y-0.5 group-hover:text-white" />
                </span>
                <span className="text-sm font-medium leading-snug text-brand-blue-deep transition-colors group-hover:text-white sm:text-base">
                  {c.name}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Cartes empilées au défilement */}
      <section className="bg-brand-cream px-3 pb-8 sm:px-4 md:px-8 lg:px-page lg:pb-4">
        <div className="mx-auto max-w-7xl">
          {cats.map((c, i) => {
            const t = THEMES[i % THEMES.length];
            return (
              <article
                key={c.slug}
                id={c.slug}
                style={{ top: `calc(6.5rem + ${i * 1.25}rem)` }}
                className={cn(
                  "mb-6 scroll-mt-28 overflow-hidden rounded-[2rem] shadow-[0_-20px_60px_-30px_rgba(49,62,69,0.45)] lg:mb-10 lg:rounded-[2.75rem] [@media(min-width:1280px)_and_(min-height:800px)]:sticky",
                  t.card,
                )}
              >
                <div className="grid md:grid-cols-12 xl:min-h-[min(74vh,680px)]">
                  {/* Texte et produits */}
                  <div className="flex flex-col p-6 sm:p-8 md:col-span-7 lg:p-10 xl:p-12">
                    <div className={cn("flex items-start justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.2em] sm:text-xs sm:tracking-[0.3em]", t.muted)}>
                      <span>{c.name}</span>
                      <span className="shrink-0 font-accent text-base normal-case leading-none tracking-normal">
                        0{i + 1} / 0{cats.length}
                      </span>
                    </div>
                    <h2 className={cn("mt-5 text-[1.65rem] font-semibold leading-[1.12] tracking-tight sm:text-3xl lg:text-4xl xl:text-[2.6rem]", t.title)}>
                      {c.title}
                    </h2>
                    <p className={cn("mt-4 max-w-xl font-accent text-base leading-relaxed sm:text-lg", t.text)}>{firstSentence(c.intro)}</p>

                    <ul className={cn("mt-7 grid border-t sm:grid-cols-2 sm:gap-x-6 md:grid-cols-1 xl:grid-cols-2 xl:gap-x-8", t.line)}>
                      {c.products.map((p) => (
                        <li key={p.slug} className={cn("border-b", t.line)}>
                          <Link
                            href={`/nos-solutions/${c.slug}/${p.slug}`}
                            className={cn("group -mx-2 flex items-center justify-between gap-4 rounded-xl px-2 py-3 text-[15px] transition-colors", t.row)}
                          >
                            <span className={cn("transition-transform duration-300 group-hover:translate-x-2", t.title)}>{p.name}</span>
                            <ArrowUpRight className={cn("h-4 w-4 shrink-0 opacity-40 transition-all duration-300 group-hover:rotate-45 group-hover:opacity-100", t.title)} />
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/nos-solutions/${c.slug}`}
                      className={cn("group mt-8 inline-flex w-fit items-center gap-3 rounded-full py-2 pl-6 pr-2 text-sm font-semibold", t.pill)}
                    >
                      Découvrir
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                  </div>

                  {/* Photo */}
                  <div className="relative order-first h-52 p-3 pb-0 sm:h-72 md:order-none md:col-span-5 md:h-auto md:min-h-[24rem] md:p-3 md:pl-0 lg:p-4 lg:pl-0">
                    <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] lg:rounded-[2rem]">
                      <Image
                        src={CATEGORY_IMAGES[c.slug]}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 40vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
