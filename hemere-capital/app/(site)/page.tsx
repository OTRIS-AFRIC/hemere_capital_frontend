import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { HomeHero } from "@/components/home/HomeHero";
import { Philosophy } from "@/components/home/Philosophy";
import { Needs } from "@/components/home/Needs";
import { Method } from "@/components/home/Method";
import { SolutionsShowcase, type ShowcaseItem } from "@/components/home/SolutionsShowcase";
import { CATEGORY_IMAGES, content } from "@/lib/site";

/** Autorités et organismes cités dans « Un cadre réglementaire exigeant ». */
const AUTHORITIES = [
  "CNCGP — Chambre nationale des conseils en gestion de patrimoine",
  "AMF — Autorité des marchés financiers",
  "ACPR — Autorité de contrôle prudentiel et de résolution",
  "ORIAS — n° 25002145",
  "CCI Paris Île-de-France — Carte T",
];

export default function Home() {
  const showcase: ShowcaseItem[] = content.solutions.map((c) => ({
    slug: c.slug,
    name: c.name,
    title: c.title,
    count: c.products.length,
    image: CATEGORY_IMAGES[c.slug],
  }));

  return (
    <>
      <HomeHero />
      <Philosophy />
      <Needs />
      <Method />

      {/* Nos solutions */}
      <section className="bg-brand-cream px-4 py-24 md:px-8 lg:px-page lg:py-32">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-blue-muted">Nos solutions</p>
              <h2 className="mt-6 max-w-2xl text-3xl font-semibold leading-tight text-brand-blue-deep lg:text-[2.6rem]">
                Des solutions sélectionnées{" "}
                <span className="font-accent font-normal text-brand-blue-muted">pour vos objectifs</span>
              </h2>
            </div>
            <Link href="/nos-solutions" className="group inline-flex items-center gap-2 font-medium text-brand-blue-deep">
              Toutes nos solutions
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeIn>
          <FadeIn delay={0.1}>
            <SolutionsShowcase items={showcase} />
          </FadeIn>
        </div>
      </section>

      {/* Cadre réglementaire */}
      <section className="overflow-hidden bg-brand-cream pb-10 lg:pb-14">
        <FadeIn className="mx-auto mb-10 max-w-3xl px-4 text-center">
          <p className="font-accent text-2xl leading-snug text-brand-blue-deep lg:text-3xl">
            « La confiance patrimoniale se construit dans la durée ; elle repose sur l&apos;exigence, l&apos;intégrité et la
            responsabilité. »
          </p>
          <Link href="/a-propos#cadre-reglementaire" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-blue-muted hover:text-brand-blue-deep">
            Un cadre réglementaire exigeant <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
        <div className="bg-white py-6">
          <ul className="flex w-max animate-marquee" aria-label="Autorités et organismes de contrôle">
            {[...AUTHORITIES, ...AUTHORITIES].map((a, i) => (
              <li key={i} aria-hidden={i >= AUTHORITIES.length} className="flex items-center gap-10 px-5 text-sm font-medium uppercase tracking-[0.2em] text-brand-blue-main">
                {a}
                <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow-dark" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="bg-brand-cream px-4 pb-14 md:px-8 lg:px-page lg:pb-20">
        <FadeIn className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-brand-blue-deep px-6 py-11 text-center lg:px-16 lg:py-14">
          <h2 className="relative text-2xl font-semibold text-white lg:text-[2.1rem]">
            Échangeons sur <span className="font-accent font-normal italic text-white">votre situation</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-balance text-white/70">
            Un premier entretien, sans engagement et sans frais, pour comprendre votre situation et vos objectifs et vous
            présenter notre méthode de travail.
          </p>
          <Link
            href="/contact"
            className="group relative mt-7 inline-flex items-center gap-3 rounded-full bg-white py-2 pr-2 pl-7 font-medium text-brand-blue-deep transition-colors hover:bg-brand-cream"
          >
            Prendre rendez-vous
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue-deep text-white transition-transform duration-500 group-hover:rotate-[-45deg]">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </FadeIn>
      </section>
    </>
  );
}
