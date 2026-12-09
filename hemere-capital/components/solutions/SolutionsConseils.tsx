"use client";

import React from "react";
import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { ArrowRight } from "lucide-react";

export function SolutionsConseils() {
  const conseils = [
    {
      title: "Conseil patrimonial & social",
      description:
        "Un accompagnement à 360° pour vos sujets juridiques, fiscaux, sociaux et professionnels.",
      slug: "conseil-patrimonial-social",
    },
    {
      title: "Family Office & Ingénierie",
      description:
        "L'équilibre parfait entre le service d'exception et la proximité d'une structure à taille humaine.",
      slug: "family-office",
    },
    {
      title: "Conseil & ingénierie financière",
      description:
        "Accompagnement sur-mesure en matière de conseil stratégique et d'ingénierie financière haut de gamme.",
      slug: "ingenierie-financiere",
    },
  ];

  return (
    <section 
      className="py-16 md:py-24 text-white px-4 md:px-8 lg:px-page"
      style={{ backgroundColor: "var(--brand-blue-deep, #313E45)" }}
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* En-tête de section */}
        <div>
          <h2 className="text-xs sm:text-sm font-serif font-bold tracking-widest text-[#f1ca73] uppercase">
            NOS SOLUTIONS CONSEILS
          </h2>
          <div className="w-12 h-[2px] bg-[#f1ca73] my-3" />
        </div>

        {/* Grille 3 colonnes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {conseils.map((item, index) => (
            <FadeIn key={item.slug} direction="up" delay={0.1 * index}>
              <div className="bg-white/5 border border-white/10 p-8 h-full flex flex-col justify-between hover:border-[#f1ca73] transition-all duration-300 group">
                <div className="space-y-4">
                  <h3 className="text-xl font-serif font-semibold text-white group-hover:text-[#f1ca73] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-300 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-8 flex justify-end">
                  <Link
                    href={`/solutions/${item.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#f1ca73]"
                  >
                    <span>En savoir plus</span>
                    <div className="w-8 h-8 rounded-full border border-[#f1ca73]/40 flex items-center justify-center group-hover:bg-[#f1ca73] group-hover:text-brand-blue-deep transition-all">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}