"use client";

import React from "react";
import { FadeIn } from "@/components/motion/FadeIn";
import { ShieldCheck, Award, Scale } from "lucide-react";

export function Accreditations() {
  return (
    <section id="accreditations" className="py-24 lg:py-32 bg-white dark:bg-brand-blue-deep/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-page">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">

          {/* Text Content */}
          <div className="lg:col-span-7">
            <FadeIn>
              <div className="inline-flex items-center space-x-2 mb-6">
                <div className="w-8 h-[2px] bg-brand-yellow" />
                <span className="text-sm font-bold tracking-widest text-brand-blue-deep dark:text-white uppercase">
                  Conformité & Rigueur
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h2 className="text-4xl lg:text-5xl font-bold text-brand-blue-deep dark:text-white mb-8 leading-tight">
                Des accréditations <br />
                <span className="font-accent italic text-brand-yellow font-normal">reconnues</span> et une expertise éprouvée
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="space-y-6 text-lg text-brand-blue-muted dark:text-white/70 leading-relaxed">
                <p>
                  Nous possédons toutes les accréditations essentielles pour exercer en toute transparence nos métiers.
                  Agréés par l’ORIAS, l’ANACOFI et la Chambre de Commerce et d’Industrie, elles garantissent la mise en place
                  de la conformité dans nos services, et notre capacité à vous accompagner sereinement.
                </p>
                <p>
                  <strong className="text-brand-blue-deep dark:text-white font-bold">La conformité est au cœur de notre démarche.</strong>
                  Nous veillons à respecter strictement les réglementations en vigueur, et nous sommes en constante amélioration
                  en nous assurant que chaque prestation soit encadrée par des procédures rigoureuses et régulièrement mises à jour.
                </p>
              </div>
            </FadeIn>

            {/* Certification Badges */}
            <FadeIn delay={0.3} className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <div className="flex flex-col items-start">
                <span className="text-xs font-bold text-brand-blue-deep dark:text-white mb-2 tracking-tighter">AGRÉÉ PAR</span>
                <span className="text-xl font-bold text-brand-blue-deep dark:text-white border-b-2 border-brand-yellow">ORIAS</span>
              </div>
              <div className="flex flex-col items-start">
                <span className="text-xs font-bold text-brand-blue-deep dark:text-white mb-2 tracking-tighter">MEMBRE DE</span>
                <span className="text-xl font-bold text-brand-blue-deep dark:text-white border-b-2 border-brand-yellow">ANACOFI</span>
              </div>
              <div className="flex flex-col items-start">
                <span className="text-xs font-bold text-brand-blue-deep dark:text-white mb-2 tracking-tighter">CERTIFIÉ</span>
                <span className="text-xl font-bold text-brand-blue-deep dark:text-white border-b-2 border-brand-yellow">CCI</span>
              </div>
            </FadeIn>
          </div>

          {/* Video Side */}
          <div className="lg:col-span-5">
            <FadeIn direction="left">
              <div className="relative overflow-hidden">
                <video
                  src="/CBP-Agrements-conformite.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
