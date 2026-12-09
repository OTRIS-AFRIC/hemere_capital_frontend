"use client";

import React from "react";
import { FadeIn } from "@/components/motion/FadeIn";

interface Metric {
  value: string;
  label: string;
  description: string;
}

const metrics: Metric[] = [
  {
    value: "15+",
    label: "Années d'expertise",
    description:
      "Un savoir-faire reconnu et une approche personnalisée dans le conseil et la gestion de patrimoine.",
  },
  {
    value: "500+",
    label: "Familles accompagnées",
    description:
      "Des relations de confiance durables, fondées sur la proximité et l'indépendance.",
  },
  {
    value: "100%",
    label: "Indépendance",
    description:
      "Des préconisations sur-mesure guidées exclusivement par l'intérêt de nos clients.",
  },
  {
    value: "250 M€",
    label: "D'actifs conseillés",
    description:
      "Une gestion rigoureuse et optimisée des actifs financiers et immobiliers confiés.",
  },
];

export function KeyMetrics() {
  return (
    <section 
      className="py-16 md:py-24 text-white px-4 md:px-8 lg:px-page overflow-hidden"
      style={{ backgroundColor: "var(--brand-blue-deep, #313E45)" }}
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Titre de section avec séparateur doré */}
        <FadeIn direction="up">
          <div className="mb-12 md:mb-16">
            <h2 className="text-xl md:text-2xl font-serif font-semibold tracking-wider uppercase text-white">
              Chiffres clés
            </h2>
            <div 
              className="w-16 h-[2px] mt-3"
              style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
            />
          </div>
        </FadeIn>

        {/* Grille des 4 métriques */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 text-center">
          {metrics.map((metric, index) => (
            <FadeIn 
              key={index} 
              direction="up" 
              delay={0.1 * (index + 1)}
              className="flex flex-col items-center"
            >
              {/* Valeur chiffrée en grand format Serif */}
              <span className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold tracking-tight text-white mb-2">
                {metric.value}
              </span>

              {/* Libellé / Titre du chiffre */}
              <h3 className="text-base sm:text-lg font-medium text-white/95 mb-2">
                {metric.label}
              </h3>

              {/* Court texte explicatif */}
              <p className="text-xs sm:text-sm text-white/75 font-light leading-relaxed max-w-xs">
                {metric.description}
              </p>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}