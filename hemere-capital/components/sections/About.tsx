"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/FadeIn";
import { StaggerContainer } from "@/components/motion/StaggerContainer";

export function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 bg-white dark:bg-brand-blue-deep/5 overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-yellow/5 -skew-x-12 transform origin-top-right -z-10" />

      <div className="max-w-7xl mx-auto px-page">
        <StaggerContainer className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">

          {/* Left Title Side (5 cols) */}
          <div className="lg:col-span-5 relative">
            {/* Background typographic accent */}
            <div className="absolute -top-10 -left-10 text-[10rem] font-accent font-bold text-brand-blue-deep/[0.03] dark:text-white/[0.02] leading-none select-none pointer-events-none -z-10">
              Expert
            </div>

            <FadeIn>
              <div className="inline-flex items-center space-x-2 mb-8">
                <div className="w-8 h-[2px] bg-brand-yellow" />
                <span className="text-sm font-bold tracking-widest text-brand-blue-deep dark:text-white uppercase">
                  À Propos
                </span>
              </div>
            </FadeIn>

            <FadeIn>
              <h2 className="text-5xl lg:text-6xl font-bold text-brand-blue-deep dark:text-white mb-6 leading-[1.1] tracking-tight">
                Votre <br /> conseiller <br />
                <span className="font-accent italic font-normal text-brand-yellow">patrimonial</span>
              </h2>
            </FadeIn>
          </div>

          {/* Right Text Side (7 cols) */}
          <div className="lg:col-span-7 lg:pt-16">

            {/* Definition / Mission Statement Style */}
            <FadeIn>
              <div className="relative pl-8 lg:pl-10 border-l-2 border-brand-yellow mb-10">
                <span className="absolute -left-6 -top-6 text-8xl text-brand-yellow/20 font-accent italic leading-none select-none">"</span>
                <p className="text-xl lg:text-2xl text-brand-blue-deep dark:text-white/90 leading-relaxed font-medium relative z-10">
                  <strong className="text-brand-yellow">Conseiller patrimonial :</strong> personne de confiance qui se base sur votre bilan patrimonial pour vous apporter les conseils adaptés à votre situation financière, fiscale et patrimoniale.
                </p>
              </div>
            </FadeIn>

            <FadeIn>
              <p className="text-lg text-brand-blue-muted dark:text-white/60 leading-relaxed mb-12 max-w-2xl">
                Je vous aide donc à gérer votre patrimoine afin de répondre précisément à vos objectifs de court, moyen et long terme. Notre relation s'inscrit dans la durée nous permettant ainsi d'atteindre vos objectifs dans les meilleures conditions.
              </p>
            </FadeIn>

            <FadeIn>
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Button size="lg" className="bg-brand-yellow hover:bg-brand-yellow-dark text-brand-blue-deep font-bold px-8 py-7 rounded-xl transition-all shadow-lg active:scale-95">
                  Prendre contact
                </Button>
                <Button variant="ghost" className="group text-brand-blue-deep dark:text-white hover:bg-transparent px-0 text-base font-medium">
                  En savoir plus
                  <ArrowRight className="ml-2 w-5 h-5 text-brand-yellow transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </FadeIn>
          </div>
        </StaggerContainer>
      </div>
    </section>
  );
}
