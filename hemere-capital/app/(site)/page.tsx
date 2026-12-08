import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, HeartHandshake, Landmark, PiggyBank, Receipt, Sunset } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { CtaBand } from "@/components/site/CtaBand";
import { content } from "@/lib/site";

const NEEDS = [
  {
    icon: PiggyBank,
    title: "Épargner & investir",
    text: "Faire croître son patrimoine, privé ou professionnel, exige une vision globale : vos objectifs d'épargne, de fiscalité, de retraite et de transmission, votre profil d'investisseur et vos horizons d'investissement.",
    href: "/nos-solutions/placements-financiers",
  },
  {
    icon: Receipt,
    title: "Optimiser sa fiscalité",
    text: "Mobiliser les leviers prévus par la loi pour diminuer le poids de votre imposition (impôt sur le revenu, impôt sur les sociétés, impôt sur la fortune immobilière) de façon cohérente avec vos objectifs patrimoniaux.",
    href: "/vos-objectifs/votre-fiscalite",
  },
  {
    icon: Briefcase,
    title: "Développer, protéger ou transmettre son entreprise",
    text: "Création, développement, transmission de l'entreprise : à chaque étape de votre vie de chef d'entreprise ou de professionnel libéral, nous vous accompagnons avec une stratégie patrimoniale globale, pensée pour vos ambitions personnelles et professionnelles.",
    href: "/nos-expertises/accompagnement-dirigeants",
  },
  {
    icon: Sunset,
    title: "Préparer sa retraite",
    text: "Anticiper vos revenus futurs et préparer sereinement la transition. Une préparation engagée tôt permet d'étaler votre effort d'épargne dans le temps et d'aborder en douceur la fin de votre vie professionnelle, au moment où vos revenus diminuent.",
    href: "/vos-objectifs/votre-retraite",
  },
  {
    icon: Landmark,
    title: "Transmettre son patrimoine",
    text: "Organiser la transmission selon vos volontés, dans un cadre juridique et fiscal maîtrisé.",
    href: "/vos-objectifs/transmission-de-votre-patrimoine",
  },
  {
    icon: HeartHandshake,
    title: "Protéger ses proches",
    text: "Sécuriser l'avenir de votre conjoint et de votre famille.",
    href: "/vos-objectifs/votre-famille",
  },
];

const STEPS = [
  {
    title: "Une rencontre",
    text: "Un premier échange, dans un cadre confidentiel et attentif, pour comprendre votre situation personnelle et professionnelle, vos projets, vos attentes et votre profil d'investisseur.",
  },
  {
    title: "Un diagnostic patrimonial",
    text: "Un bilan patrimonial complet (actifs, revenus, charges, fiscalité, contrats), établi après avoir recueilli vos connaissances, votre expérience, votre situation financière et vos objectifs, afin de mesurer votre exposition au risque.",
  },
  {
    title: "Une stratégie sur mesure",
    text: "Une stratégie cohérente et hiérarchisée dans le temps, assortie de recommandations argumentées et expliquées en toute transparence.",
  },
  {
    title: "Un suivi personnalisé",
    text: "La réalisation des opérations retenues avec nos partenaires, puis un accompagnement dans la durée, avec au minimum un rendez-vous annuel pour ajuster votre stratégie afin que votre patrimoine demeure aligné avec vos objectifs et l'évolution de la réglementation.",
  },
];

export default function Home() {
  return (
    <>
      {/* 1.1 Bandeau d'accueil */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-brand-blue-deep px-4 pt-36 pb-20 md:px-8 lg:px-page lg:pt-44">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative z-10 text-center lg:text-left">
            <FadeIn delay={0.1}>
              <h1 className="mb-8 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Notre expertise patrimoniale{" "}
                <span className="font-accent font-normal text-brand-yellow">au service de vos ambitions</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="mx-auto mb-10 max-w-xl text-lg font-light leading-relaxed text-white/75 lg:mx-0">
                Structurer, optimiser et transmettre votre patrimoine avec un interlocuteur dédié et une stratégie construite pour vous.
              </p>
            </FadeIn>
            <FadeIn delay={0.3} className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-brand-yellow px-8 py-4 font-bold text-brand-blue-deep shadow-lg transition-colors hover:bg-brand-yellow-dark">
                Prendre rendez-vous <ArrowRight className="h-5 w-5" />
              </Link>
              <Link href="#demarche" className="rounded-xl border border-white/25 px-8 py-4 font-medium text-white transition-colors hover:bg-white/5">
                Découvrir notre démarche
              </Link>
            </FadeIn>
          </div>

          <FadeIn direction="left" delay={0.2} className="relative mx-auto h-[340px] w-full max-w-[520px] sm:h-[460px]">
            <div className="absolute top-1/2 left-0 -z-0 h-32 w-full -translate-y-1/2 -rotate-6 bg-brand-yellow/5" />
            <div
              className="relative h-full w-full"
              style={{ clipPath: "polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)" }}
            >
              <Image src="/hemeres.jpg" alt="HEMERE CAPITAL, conseil en gestion de patrimoine" fill priority sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 1.2 Notre philosophie */}
      <section className="px-4 py-24 md:px-8 lg:px-page lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-4">
            <div className="mb-6 inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-brand-yellow-dark" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-blue-deep">Notre philosophie</span>
            </div>
            <h2 className="text-4xl font-bold leading-tight text-brand-blue-deep">
              Votre patrimoine, <span className="font-accent font-normal text-brand-blue-muted">votre histoire</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1} className="lg:col-span-8">
            <p className="border-l-2 border-brand-yellow-dark pl-8 text-xl leading-relaxed text-brand-blue-main lg:text-2xl">
              Votre patrimoine : c&apos;est votre histoire, le fruit de votre travail, de vos choix et de vos projets. Il mérite mieux
              qu&apos;une succession de produits ; il demande une vision d&apos;ensemble, de la méthode et du temps. Nous prenons celui
              de vous écouter, d&apos;analyser votre situation dans sa globalité, afin de bâtir avec vous une stratégie cohérente,
              documentée et pilotée dans la durée.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 1.3 Vos besoins */}
      <section className="bg-brand-blue-deep/[0.03] px-4 py-24 md:px-8 lg:px-page lg:py-32">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-14 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-blue-muted">Vos besoins</span>
            <h2 className="mt-4 text-3xl font-bold text-brand-blue-deep lg:text-4xl">
              Structuration, valorisation, protection ou encore transmission
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-brand-blue-main">
              Votre patrimoine appelle une stratégie d&apos;ensemble. Nous mobilisons des compétences pluridisciplinaires pour
              répondre de manière personnalisée et objective aux enjeux et besoins patrimoniaux de chaque client.
            </p>
          </FadeIn>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {NEEDS.map((n, i) => (
              <FadeIn key={n.title} delay={i * 0.05}>
                <Link href={n.href} className="group flex h-full flex-col rounded-2xl border border-brand-blue-light/25 bg-white p-8 transition-all hover:-translate-y-1 hover:border-brand-yellow-dark hover:shadow-xl">
                  <n.icon className="mb-6 h-8 w-8 text-brand-yellow-dark" />
                  <h3 className="mb-3 text-lg font-semibold text-brand-blue-deep">{n.title}</h3>
                  <p className="flex-1 text-sm leading-relaxed text-brand-blue-main">{n.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue-deep">
                    En savoir plus <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 1.4 Notre démarche */}
      <section id="demarche" className="scroll-mt-24 bg-brand-blue-deep px-4 py-24 md:px-8 lg:px-page lg:py-32">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-16 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-yellow">Notre démarche : une méthode en quatre temps</span>
            <h2 className="mt-4 text-3xl font-bold leading-snug text-white lg:text-4xl">
              Notre accompagnement suit une méthode précise, pour que chaque recommandation soit lisible et vérifiable.
            </h2>
          </FadeIn>
          <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.08}>
                <li className="h-full border-t border-brand-yellow/40 pt-6">
                  <span className="font-accent text-5xl text-brand-yellow">0{i + 1}</span>
                  <h3 className="mt-4 mb-3 text-lg font-semibold text-white">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-white/65">{s.text}</p>
                </li>
              </FadeIn>
            ))}
          </ol>
        </div>
      </section>

      {/* Accès rapide aux solutions */}
      <section className="px-4 py-24 md:px-8 lg:px-page">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-blue-muted">Nos solutions</span>
              <h2 className="mt-4 text-3xl font-bold text-brand-blue-deep">Des solutions sélectionnées pour vos objectifs</h2>
            </div>
            <Link href="/nos-solutions" className="inline-flex items-center gap-2 font-semibold text-brand-blue-deep hover:text-brand-yellow-dark">
              Toutes nos solutions <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeIn>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {content.solutions.map((c) => (
              <Link key={c.slug} href={`/nos-solutions/${c.slug}`} className="group rounded-2xl bg-brand-blue-main p-8 text-white transition-colors hover:bg-brand-blue-deep">
                <h3 className="text-lg font-semibold">{c.name}</h3>
                <p className="mt-3 text-sm text-white/65">{c.products.length} solutions</p>
                <ArrowRight className="mt-8 h-5 w-5 text-brand-yellow transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
