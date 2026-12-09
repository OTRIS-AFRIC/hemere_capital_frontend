import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { FadeIn } from "@/components/motion/FadeIn";
import { content } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Vos objectifs | HEMERE CAPITAL",
  description: "Notre engagement patrimonial pour transformer vos objectifs en réalité.",
};

/** Tuiles larges illustrées (mosaïque) ; les autres sont typographiques. */
const FEATURED: Record<string, string> = {
  "votre-patrimoine": "/besoin.jpg",
  "transmission-de-votre-patrimoine": "/transmission-patrimoniale.avif",
};

export default function ObjectifsPage() {
  return (
    <>
      <PageHero
        eyebrow="Vos objectifs"
        title="Notre engagement patrimonial pour transformer vos objectifs en réalité."
        tagline="Chaque objectif appelle sa propre stratégie : choisissez celui qui vous ressemble."
        crumbs={[{ name: "Vos objectifs" }]}
      />

      <section className="bg-brand-cream px-3 pb-8 sm:px-4 md:px-8 lg:px-page lg:pb-4">
        <ul className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {content.objectifs.map((o, i) => {
            const image = FEATURED[o.slug];
            return (
              <li key={o.slug} className={cn(image && (i === 0 ? "sm:col-span-2" : "lg:col-span-2"))}>
                <FadeIn delay={(i % 3) * 0.06} className="h-full">
                  <Link
                    href={`/vos-objectifs/${o.slug}`}
                    className={cn(
                      "group relative flex h-full min-h-[18rem] flex-col justify-between overflow-hidden rounded-[2rem] p-7 transition-colors duration-500 lg:min-h-[22rem] lg:p-9",
                      image ? "text-white" : "bg-white hover:bg-brand-blue-deep",
                    )}
                  >
                    {image && (
                      <>
                        <Image
                          src={image}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 66vw, 100vw"
                          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-brand-blue-deep/55 transition-colors duration-500 group-hover:bg-brand-blue-deep/65" />
                      </>
                    )}

                    <div className="relative flex items-start justify-between gap-4">
                      <span
                        className={cn(
                          "font-accent text-5xl leading-none transition-colors duration-500 lg:text-6xl",
                          image ? "text-brand-yellow" : "text-brand-yellow-dark group-hover:text-brand-yellow",
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-500 group-hover:rotate-45",
                          image
                            ? "border-white/40 group-hover:border-brand-yellow group-hover:bg-brand-yellow group-hover:text-brand-blue-deep"
                            : "border-brand-blue-deep/15 text-brand-blue-deep group-hover:border-brand-yellow group-hover:bg-brand-yellow",
                        )}
                      >
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>

                    <div className="relative mt-10">
                      <h2
                        className={cn(
                          "text-2xl font-semibold tracking-tight transition-colors duration-500 lg:text-[1.75rem]",
                          image ? "text-white" : "text-brand-blue-deep group-hover:text-white",
                        )}
                      >
                        {o.name}
                      </h2>
                      <p
                        className={cn(
                          "mt-3 max-w-md font-accent text-lg leading-snug transition-colors duration-500",
                          image ? "text-white/80" : "text-brand-blue-muted group-hover:text-white/70",
                        )}
                      >
                        {o.tagline}
                      </p>
                    </div>
                  </Link>
                </FadeIn>
              </li>
            );
          })}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}
