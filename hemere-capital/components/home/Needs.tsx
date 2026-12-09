"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { cn } from "@/lib/utils";

const NEEDS = [
  {
    title: "Épargner & investir",
    text: "Faire croître son patrimoine, privé ou professionnel, exige une vision globale : vos objectifs d'épargne, de fiscalité, de retraite et de transmission, votre profil d'investisseur et vos horizons d'investissement.",
    href: "/nos-solutions/placements-financiers",
  },
  {
    title: "Optimiser sa fiscalité",
    text: "Mobiliser les leviers prévus par la loi pour diminuer le poids de votre imposition (impôt sur le revenu, impôt sur les sociétés, impôt sur la fortune immobilière) de façon cohérente avec vos objectifs patrimoniaux.",
    href: "/vos-objectifs/votre-fiscalite",
  },
  {
    title: "Développer, protéger ou transmettre son entreprise",
    text: "Création, développement, transmission de l'entreprise : à chaque étape de votre vie de chef d'entreprise ou de professionnel libéral, nous vous accompagnons avec une stratégie patrimoniale globale, pensée pour vos ambitions personnelles et professionnelles.",
    href: "/nos-expertises/accompagnement-dirigeants",
  },
  {
    title: "Préparer sa retraite",
    text: "Anticiper vos revenus futurs et préparer sereinement la transition. Une préparation engagée tôt permet d'étaler votre effort d'épargne dans le temps et d'aborder en douceur la fin de votre vie professionnelle, au moment où vos revenus diminuent.",
    href: "/vos-objectifs/votre-retraite",
  },
  {
    title: "Transmettre son patrimoine",
    text: "Organiser la transmission selon vos volontés, dans un cadre juridique et fiscal maîtrisé.",
    href: "/vos-objectifs/transmission-de-votre-patrimoine",
  },
  {
    title: "Protéger ses proches",
    text: "Sécuriser l'avenir de votre conjoint et de votre famille.",
    href: "/vos-objectifs/votre-famille",
  },
];

export function Needs() {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative -mt-10 rounded-t-[2.5rem] bg-brand-blue-deep px-4 py-16 md:px-8 lg:-mt-14 lg:rounded-t-[3rem] lg:px-page lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
        <FadeIn className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-yellow">Vos besoins</p>
          <h2 className="mt-5 text-2xl font-semibold leading-tight text-white lg:text-[2.1rem]">
            Structuration, valorisation, protection{" "}
            <span className="font-accent font-normal text-brand-yellow">ou encore transmission</span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/65">
            Votre patrimoine appelle une stratégie d&apos;ensemble. Nous mobilisons des compétences pluridisciplinaires pour
            répondre de manière personnalisée et objective aux enjeux et besoins patrimoniaux de chaque client.
          </p>
        </FadeIn>

        <ul className="lg:col-span-7">
          {NEEDS.map((n, i) => {
            const isOpen = open === i;
            return (
              <li key={n.title} className="border-b border-white/10 first:border-t" onMouseEnter={() => setOpen(i)}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-baseline gap-5 py-5 text-left"
                >
                  <span className={cn("font-accent text-base transition-colors", isOpen ? "text-brand-yellow" : "text-white/35")}>
                    0{i + 1}
                  </span>
                  <span
                    className={cn(
                      "text-lg font-medium transition-all duration-500 lg:text-xl",
                      isOpen ? "translate-x-2 text-white" : "text-white/60",
                    )}
                  >
                    {n.title}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col gap-5 pb-6 pl-10 sm:flex-row sm:items-end sm:justify-between">
                        <p className="max-w-lg text-sm leading-relaxed text-white/70">{n.text}</p>
                        <Link
                          href={n.href}
                          aria-label={`En savoir plus : ${n.title}`}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-brand-blue-deep transition-transform duration-500 hover:rotate-45"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
