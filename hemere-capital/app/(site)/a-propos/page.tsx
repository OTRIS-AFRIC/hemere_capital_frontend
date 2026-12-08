import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, Handshake, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "À propos | HEMERE CAPITAL",
  description: "Un cabinet de conseil en gestion de patrimoine à taille humaine, créé en 2024 à Paris par Emmanuel SALÉ.",
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Confiance et intégrité",
    text: "Nous exerçons notre métier avec éthique, discrétion et transparence. Chaque recommandation vous est expliquée, justifiée et formulée dans votre intérêt, avec l'exigence qu'appelle la gestion d'un patrimoine. Les frais et la rémunération du cabinet vous sont présentés avant tout engagement.",
  },
  {
    icon: Handshake,
    title: "Une approche sur mesure",
    text: "Aucune situation patrimoniale ne ressemble à une autre. Nous prenons le temps de comprendre votre histoire, vos priorités et vos contraintes avant de concevoir une stratégie qui vous est propre, ajustée à vos projets de vie et à l'évolution de votre situation.",
  },
  {
    icon: Eye,
    title: "Disponibilité et suivi",
    text: "Les marchés, la réglementation et vos priorités évoluent. Votre conseiller reste joignable directement, suit attentivement votre situation et réexamine régulièrement votre stratégie avec vous, afin qu'elle demeure alignée sur vos objectifs.",
  },
];

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="mb-6 inline-flex items-center gap-3">
      <span className="h-[2px] w-8 bg-brand-yellow-dark" />
      <span className={`text-xs font-bold uppercase tracking-[0.25em] ${light ? "text-brand-yellow" : "text-brand-blue-muted"}`}>{children}</span>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="À propos" title="Un cabinet pensé pour la proximité" crumbs={[{ name: "À propos" }]} />

      {/* 2.1 Notre histoire */}
      <section id="notre-histoire" className="scroll-mt-24 px-4 py-24 md:px-8 lg:px-page">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-4">
            <Eyebrow>Notre histoire</Eyebrow>
            <h2 className="text-3xl font-bold text-brand-blue-deep">Né d&apos;une conviction</h2>
          </FadeIn>
          <FadeIn delay={0.1} className="space-y-6 text-lg leading-relaxed text-brand-blue-main lg:col-span-8">
            <p>
              HEMERE CAPITAL est né d&apos;une conviction : à l&apos;heure où l&apos;information est abondante et où les décisions
              patrimoniales se complexifient, chacun a besoin de se sentir en confiance, écouté, informé et accompagné dans la
              gestion de son patrimoine. Cette confiance ne se décrète pas : elle se construit dans la proximité, la disponibilité et
              la transparence d&apos;une relation durable, avec des professionnels impliqués et responsables de bout en bout.
            </p>
            <p>
              Créé en 2024, notre cabinet fait de cette proximité son principe d&apos;exercice. Nous avons donc fait le choix
              d&apos;une structure à taille humaine, où vous connaissez votre interlocuteur et pouvez le joindre directement. Vous
              êtes écouté avant d&apos;être conseillé, informé avant de décider, et accompagné bien après la mise en œuvre.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 2.2 Une vision, un engagement */}
      <section id="vision" className="scroll-mt-24 bg-brand-blue-deep px-4 py-24 md:px-8 lg:px-page">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
          <FadeIn className="lg:col-span-4">
            <Eyebrow light>Une vision, un engagement</Eyebrow>
            <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-brand-yellow/30">
              <Image
                src="/Photo3 .JPG"
                alt="Emmanuel SALÉ, Directeur Général & Fondateur de HEMERE CAPITAL"
                fill
                sizes="(min-width: 1024px) 384px, 100vw"
                className="object-cover"
              />
            </div>
            <p className="mt-6 max-w-sm font-accent text-lg leading-relaxed text-brand-yellow/90">
              « Le plus difficile, c&apos;est de décider d&apos;agir. Le reste ne tient qu&apos;à la persévérance. »
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="lg:col-span-8">
            <h2 className="text-3xl font-bold text-white lg:text-4xl">Mensah Emmanuel SALÉ</h2>
            <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-brand-yellow">Directeur Général &amp; Fondateur</p>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-white/75">
              <p>
                Expert en ingénierie patrimoniale, Emmanuel SALÉ conjugue une double compétence, financière et juridique. Diplômé
                du master Ingénierie et Gestion de Patrimoine en école de commerce, il est également titulaire d&apos;une maîtrise en
                droit, qui lui confère la compétence juridique appropriée (CJA).
              </p>
              <p>
                Son parcours de plus de seize ans, au cœur de la fiscalité publique, de la banque puis en cabinets de gestion de
                patrimoine en tant que salarié, lui donne une lecture complète des situations patrimoniales, de l&apos;analyse fiscale
                à la mise en œuvre des solutions. Immatriculé à l&apos;ORIAS (CIF, IAS, COBSP) et titulaire de la carte T, il a fondé
                HEMERE CAPITAL pour exercer son métier avec objectivité, en sélectionnant librement ses partenaires, et demeurer au
                plus près des personnes qui lui confient leur patrimoine.
              </p>
            </div>
            <Link href="/contact" className="mt-10 inline-flex items-center gap-2 rounded-xl bg-brand-yellow px-8 py-4 font-bold text-brand-blue-deep hover:bg-brand-yellow-dark">
              Prendre RDV <ArrowRight className="h-5 w-5" />
            </Link>

            <div className="mt-16 rounded-2xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Pourquoi consulter un conseiller en gestion de patrimoine ?</h3>
              <div className="mt-5 space-y-4 leading-relaxed text-white/70">
                <p>
                  Faire appel à un conseiller en gestion de patrimoine, c&apos;est choisir de ne plus gérer votre patrimoine au fil
                  des opportunités, mais de le construire, de le développer et de le transmettre selon une stratégie définie.
                </p>
                <p>
                  Votre patrimoine ne se résume pas à votre épargne ou à vos placements financiers. Il engage l&apos;ensemble de
                  votre situation : personnelle, familiale, professionnelle, financière, immobilière et fiscale.
                </p>
                <p>
                  Le rôle du conseiller est de donner une cohérence à l&apos;ensemble et de vous accompagner dans vos décisions à
                  chaque étape de votre vie, en coordonnant si besoin l&apos;intervention de votre notaire, de votre expert-comptable
                  ou de votre avocat.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2.3 Nos fondations */}
      <section id="fondations" className="scroll-mt-24 px-4 py-24 md:px-8 lg:px-page">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-14">
            <Eyebrow>Nos fondations</Eyebrow>
            <h2 className="text-3xl font-bold text-brand-blue-deep lg:text-4xl">Des valeurs qui fondent chacun de nos conseils</h2>
          </FadeIn>
          <div className="grid gap-6 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-brand-blue-light/25 p-8">
                  <v.icon className="mb-6 h-8 w-8 text-brand-yellow-dark" />
                  <h3 className="mb-3 text-lg font-semibold text-brand-blue-deep">{v.title}</h3>
                  <p className="text-sm leading-relaxed text-brand-blue-main">{v.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 2.4 Un cadre réglementaire exigeant */}
      <section id="cadre-reglementaire" className="scroll-mt-24 bg-brand-blue-deep/[0.03] px-4 py-24 md:px-8 lg:px-page">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-4">
            <Eyebrow>Un cadre réglementaire exigeant</Eyebrow>
            <div className="flex flex-wrap gap-2">
              {["CNCGP", "AMF", "ACPR", "ORIAS", "CCI Paris IdF"].map((b) => (
                <span key={b} className="rounded-full border border-brand-blue-deep/15 bg-white px-4 py-1.5 text-xs font-semibold text-brand-blue-deep">
                  {b}
                </span>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.1} className="space-y-6 leading-relaxed text-brand-blue-main lg:col-span-8">
            <p className="text-lg">
              HEMERE CAPITAL exerce ses activités de conseil en investissements financiers, de courtage en assurance,
              d&apos;intermédiation en opérations de banque et de transactions immobilières dans un cadre réglementaire strict. Nous
              y voyons la garantie d&apos;un conseil honnête, loyal et transparent, conforme aux exigences de la profession.
            </p>
            <p>
              Le cabinet est membre de la Chambre nationale des conseils en gestion de patrimoine (CNCGP), association
              professionnelle agréée par l&apos;Autorité des marchés financiers. Ses activités relèvent du contrôle des autorités
              françaises compétentes : l&apos;Autorité des marchés financiers (AMF), l&apos;Autorité de contrôle prudentiel et de
              résolution (ACPR), ainsi que l&apos;ORIAS et la CCI Paris Île-de-France pour l&apos;immatriculation et
              l&apos;habilitation professionnelles.
            </p>
            <p>
              Au-delà de ces obligations, la conformité, la confidentialité et la protection de vos intérêts guident chacune de nos
              interventions.
            </p>
            <blockquote className="border-l-2 border-brand-yellow-dark pl-6 font-accent text-2xl text-brand-blue-deep">
              « La confiance patrimoniale se construit dans la durée ; elle repose sur l&apos;exigence, l&apos;intégrité et la
              responsabilité. »
            </blockquote>
          </FadeIn>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
