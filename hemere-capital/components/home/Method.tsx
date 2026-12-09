"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FadeIn } from "@/components/motion/FadeIn";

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

export function Method() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="demarche" className="scroll-mt-24 bg-white px-4 py-24 md:px-8 lg:px-page lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
        <FadeIn className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-blue-muted">Notre démarche</p>
          <h2 className="mt-6 text-3xl font-semibold leading-tight text-brand-blue-deep lg:text-[2.6rem]">
            Une méthode <span className="font-accent font-normal text-brand-blue-muted">en quatre temps</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-brand-blue-main">
            Notre accompagnement suit une méthode précise, pour que chaque recommandation soit lisible et vérifiable.
          </p>
        </FadeIn>

        <ol ref={ref} className="relative lg:col-span-7">
          {/* Ligne de progression */}
          <span className="absolute top-2 bottom-2 left-[1.15rem] w-px bg-brand-blue-deep/10" aria-hidden />
          <motion.span
            style={{ scaleY: progress }}
            className="absolute top-2 bottom-2 left-[1.15rem] w-px origin-top bg-brand-yellow-dark"
            aria-hidden
          />
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative pb-16 pl-16 last:pb-0">
              <span className="absolute top-0 left-0 flex h-[2.3rem] w-[2.3rem] items-center justify-center rounded-full border border-brand-yellow-dark bg-white font-accent text-brand-blue-deep">
                {i + 1}
              </span>
              <FadeIn delay={0.05}>
                <h3 className="text-xl font-semibold text-brand-blue-deep lg:text-2xl">{s.title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-brand-blue-main">{s.text}</p>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
