"use client";

import { PageTransition } from "@/components/motion/PageTransition";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/motion/FadeIn";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import Image from "next/image";

export default function VosObjectifs() {
  return (
    <PageTransition>
      <Navbar />
      <main className="min-h-screen bg-white text-brand-blue-deep pt-20 overflow-hidden">
        
        {/* ================= HERO BANNER STYLE LAPLACE ================= */}
        <section className="relative w-full h-[320px] sm:h-[400px] md:h-[450px] flex items-center justify-start overflow-hidden">
          <Image
            src="/hero.jpg"
            alt="Vos Objectifs - Héméré Capital"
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
                VOS OBJECTIFS
              </h1>
              <p className="text-base sm:text-xl text-gray-200 font-light max-w-2xl">
                Notre engagement patrimonial pour transformer vos ambitions en réalité.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ================= CONTENU ÉDITORIAL ================= */}
        <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 md:px-8 lg:px-page">
          
          <div className="max-w-4xl mx-auto mb-20 space-y-8">
            <FadeIn direction="up" delay={0.2}>
              <h2 className="text-xs font-serif font-bold tracking-widest text-brand-blue-deep uppercase">
                UNE APPROCHE GLOBALE ET SUR-MESURE
              </h2>
              <div 
                className="w-12 h-[2px] my-3" 
                style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
              />
              <p className="text-lg sm:text-2xl font-serif font-light text-brand-blue-deep leading-relaxed">
                « La gestion de patrimoine va bien au-delà du simple choix d&apos;investissements. Il s&apos;agit de construire, protéger et transmettre votre patrimoine en parfaite cohérence avec votre projet de vie. »
              </p>
            </FadeIn>

            <FadeIn direction="up" delay={0.3} className="space-y-4 text-sm sm:text-base text-gray-700 font-light leading-relaxed">
              <p>
                Dans un contexte économique et fiscal en perpétuelle mutation, chaque décision doit s&apos;inscrire dans une stratégie claire, maîtrisée et orientée long terme.
              </p>
              <p>
                Chez <strong>Héméré Capital</strong>, nous concevons avec vous une stratégie patrimoniale personnalisée, alliant performance raisonnée, maîtrise des risques et optimisation fiscale rigoureuse.
              </p>
            </FadeIn>
          </div>

          {/* Titre de la Grille */}
          <FadeIn direction="up" delay={0.4} className="mb-10">
            <h3 className="text-xs font-serif font-bold tracking-widest text-brand-blue-deep uppercase">
              COMMENT NOUS VOUS ACCOMPAGNONS
            </h3>
            <div 
              className="w-16 h-[2px] mt-3" 
              style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
            />
          </FadeIn>

          {/* Grille des Besoins / Objectifs (Style Laplace) */}
          <ServicesGrid />

        </section>

      </main>
      <Footer />
    </PageTransition>
  );
}