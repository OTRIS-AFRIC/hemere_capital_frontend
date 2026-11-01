"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/motion/PageTransition";
import { FadeIn } from "@/components/motion/FadeIn";
import { ChevronRight, Home, ShieldCheck } from "lucide-react";

interface Step {
  number: string;
  title: string;
  description: string;
  tag: string;
}

const steps: Step[] = [
  {
    number: "01",
    title: "Rencontre",
    description:
      "Nous prenons le temps de vous connaître afin de comprendre votre histoire, votre situation et vos objectifs.",
    tag: "Écoute",
  },
  {
    number: "02",
    title: "Diagnostic",
    description:
      "Nous analysons avec précision l’ensemble des informations que vous nous transmettez pour établir une vision claire de votre situation.",
    tag: "Analyse",
  },
  {
    number: "03",
    title: "Stratégie",
    description:
      "Nous élaborons une stratégie personnalisée en proposant des solutions et des orientations adaptées à vos besoins.",
    tag: "Sur-mesure",
  },
  {
    number: "04",
    title: "Suivi",
    description:
      "Nous assurons un accompagnement dans la durée, avec au minimum un rendez-vous annuel pour ajuster votre stratégie.",
    tag: "Pérennité",
  },
];

export default function NotreDemarchePage() {
  return (
    <PageTransition>
      <Navbar />
      <main className="min-h-screen bg-white text-brand-blue-deep pt-20 overflow-hidden">
        
        {/* 1. HERO BANNER */}
        <section className="relative w-full h-[320px] sm:h-[400px] md:h-[450px] flex items-center justify-start overflow-hidden">
          <Image
            src="/hero.jpg"
            alt="Notre Démarche - HEMERE CAPITAL"
            fill
            priority
            className="object-cover object-center"
          />
          <div 
            className="absolute inset-0 bg-[#313E45]/80 mix-blend-multiply" 
            aria-hidden="true" 
          />
          <div className="absolute inset-0 bg-black/40" />

          <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-page w-full relative z-10 text-white">
            <FadeIn direction="up">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-bold tracking-wider uppercase mb-3">
                NOTRE DÉMARCHE
              </h1>
              <p className="text-base sm:text-xl text-gray-200 font-light max-w-2xl">
                Nous nous engageons à développer une relation durable et de confiance avec nos clients.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* 2. BREADCRUMB */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-page py-6 border-b border-gray-100">
          <nav className="flex items-center space-x-2 text-xs md:text-sm text-gray-500 font-light">
            <Link href="/" className="hover:text-brand-blue-deep flex items-center gap-1">
              <Home className="w-3.5 h-3.5" />
            </Link>
            <ChevronRight className="w-3 h-3 text-gray-400" />
            <span className="text-brand-blue-deep font-semibold">Notre Démarche</span>
          </nav>
        </div>

        {/* 3. SECTION INTRODUCTIVE (IMAGE + BLOC SOMBRE) */}
        <section className="py-12 md:py-16 max-w-7xl mx-auto px-4 md:px-8 lg:px-page">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-0 shadow-xl overflow-hidden">
            {/* Image Tour Eiffel / Architecture à gauche */}
            <div className="lg:col-span-6 min-h-[300px] lg:min-h-[400px] relative">
              <Image
                src="/besoin.jpg"
                alt="HEMERE CAPITAL - Philosophie"
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Carte foncée à droite */}
            <div 
              className="lg:col-span-6 p-8 sm:p-12 text-white flex flex-col justify-center space-y-6"
              style={{ backgroundColor: "var(--brand-blue-deep, #313E45)" }}
            >
              <FadeIn direction="up">
                <h2 className="text-xl sm:text-2xl font-serif font-semibold leading-relaxed">
                  HEMERE CAPITAL regroupe l&apos;ensemble des compétences nécessaires à la mise en place d&apos;une stratégie patrimoniale sur-mesure.
                </h2>
                <div 
                  className="w-12 h-[2px] my-4" 
                  style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
                />
                <p className="text-sm sm:text-base text-gray-200 font-light leading-relaxed">
                  Nous mettons à disposition de chaque client un interlocuteur dédié, engagé dans la durée et capable de mobiliser l&apos;ensemble de nos expertises pour protéger et valoriser vos actifs.
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* 4. SECTION MÉTHODOLOGIE EN 4 ÉTAPES */}
        <section className="py-12 md:py-20 max-w-7xl mx-auto px-4 md:px-8 lg:px-page">
          
          <FadeIn direction="up" className="mb-10">
            <h2 className="text-xs sm:text-sm font-serif font-bold tracking-widest text-brand-blue-deep uppercase">
              NOTRE MÉTHODOLOGIE DE TRAVAIL EN QUATRE TEMPS
            </h2>
            <div 
              className="w-16 h-[2px] mt-3" 
              style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
            />
          </FadeIn>

          {/* Grille 2x2 des 4 Étapes avec alternance de couleurs (Bleu Foncé / Beige) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {steps.map((step, index) => {
              // Alternance des fonds : 1 & 4 en bleu foncé, 2 & 3 en beige clair (comme sur le modèle)
              const isDark = index === 0 || index === 3;

              return (
                <FadeIn key={step.number} direction="up" delay={0.1 * index}>
                  <div 
                    className={`p-8 sm:p-10 min-h-[280px] flex flex-col justify-between transition-all duration-300 ${
                      isDark 
                        ? "text-white" 
                        : "bg-[#E8E2DC]/70 text-brand-blue-deep"
                    }`}
                    style={isDark ? { backgroundColor: "var(--brand-blue-deep, #313E45)" } : {}}
                  >
                    <div>
                      {/* En-tête de la carte : Numéro + Tag */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-2xl sm:text-3xl font-serif font-bold">
                          {step.number}.
                        </span>
                        <span 
                          className={`text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full ${
                            isDark 
                              ? "bg-white/10 text-[#f1ca73]" 
                              : "bg-brand-blue-deep/10 text-brand-blue-deep"
                          }`}
                        >
                          {step.tag}
                        </span>
                      </div>

                      {/* Titre de l'étape */}
                      <h3 className="text-xl sm:text-2xl font-serif font-semibold uppercase tracking-wide mb-3">
                        {step.title}
                      </h3>

                      {/* Description */}
                      <p className={`text-sm sm:text-base font-light leading-relaxed ${isDark ? "text-gray-200" : "text-brand-blue-deep/80"}`}>
                        {step.description}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-current/10 text-right">
                      <span className="text-[10px] font-serif uppercase tracking-widest opacity-60">
                        Étape {step.number} / 04
                      </span>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>

        </section>

        {/* 5. SECTION ACCRÉDITATIONS & CONFORMITÉ */}
        <section className="py-16 md:py-24 bg-gray-50 px-4 md:px-8 lg:px-page">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Texte Accréditations & Conformité */}
            <div className="lg:col-span-7 space-y-6">
              <FadeIn direction="up">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-[#BF4F30]" />
                  <h2 className="text-xl sm:text-2xl font-serif font-bold tracking-wider uppercase text-brand-blue-deep">
                    ACCRÉDITATIONS & CONFORMITÉ
                  </h2>
                </div>
                <div 
                  className="w-16 h-[2px] mt-3 mb-6" 
                  style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
                />
              </FadeIn>

              <FadeIn direction="up" delay={0.1}>
                <div className="space-y-4 text-sm sm:text-base text-gray-700 font-light leading-relaxed">
                  <p>
                    Nous possédons toutes les accréditations essentielles pour exercer en toute transparence nos métiers.
                    Agréés par l’ORIAS, l’ANACOFI et la Chambre de Commerce et d’Industrie, elles garantissent la mise en place
                    de la conformité dans nos services, et notre capacité à vous accompagner sereinement.
                  </p>
                  <p>
                    <strong className="text-brand-blue-deep font-semibold">
                      La conformité est au cœur de notre démarche.
                    </strong>{" "}
                    Nous veillons à respecter strictement les réglementations en vigueur, et nous sommes en constante amélioration
                    en nous assurant que chaque prestation soit encadrée par des procédures rigoureuses et régulièrement mises à jour.
                  </p>
                </div>
              </FadeIn>
            </div>

            {/* Image de droite (Visual Design / Escaliers) */}
            <div className="lg:col-span-5 h-[320px] sm:h-[400px] relative overflow-hidden shadow-xl rounded-none">
              <Image
                src="/hero.jpg"
                alt="Conformité et Agrements HEMERE CAPITAL"
                fill
                className="object-cover object-center"
              />
            </div>

          </div>
        </section>

      </main>
      <Footer />
    </PageTransition>
  );
}