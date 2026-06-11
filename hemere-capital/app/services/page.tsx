"use client";

import { PageTransition } from "@/components/motion/PageTransition";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/motion/FadeIn";
import { ServicesGrid } from "@/components/services/ServicesGrid";

export default function VosObjectifs() {
  return (
    <PageTransition>
      <Navbar />
      <main className="min-h-screen bg-white text-brand-blue-deep pt-32 pb-20 md:pt-50 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-page">

          {/* En-tête de la page */}
          <div className="text-center max-w-4xl mx-auto mb-20">

            <FadeIn direction="up" delay={0.3}>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl italic font-normal tracking-tight leading-tight mb-6">
                Vos Objectifs, <br className="sm:hidden" />
                <span className="text-brand-yellow font-accent italic font-normal">Notre Engagement Patrimonial</span>
              </h1>
            </FadeIn>

            <FadeIn direction="up" delay={0.4} className="space-y-4 max-w-3xl mx-auto text-base sm:text-lg text-brand-blue-deep/70 font-light leading-relaxed">
              <p className="font-medium text-brand-blue-deep text-lg sm:text-xl">
                Une approche globale et sur mesure pour transformer vos ambitions en réalité.
              </p>
              <p>
                La gestion de patrimoine va bien au-delà du simple choix d'investissements. Il s'agit de construire, protéger et transmettre votre patrimoine en parfaite cohérence avec votre projet de vie.
              </p>
              <p>
                Dans un contexte économique et fiscal en perpétuelle mutation, chaque décision doit s'inscrire dans une stratégie claire, maîtrisée et orientée long terme. Chez Hemere Capital, nous concevons avec vous une stratégie patrimoniale personnalisée, alliant performance raisonnée, maîtrise des risques et optimisation fiscale.
              </p>
            </FadeIn>
          </div>

          {/* Titre de la Grille */}
          <FadeIn direction="up" delay={0.5} className="mb-12 text-center lg:text-left border-b border-brand-blue-deep/10 pb-4">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Comment nous vous accompagnons ?
            </h2>
          </FadeIn>

          {/* Grille de Flip Cards */}
          <ServicesGrid />

        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}