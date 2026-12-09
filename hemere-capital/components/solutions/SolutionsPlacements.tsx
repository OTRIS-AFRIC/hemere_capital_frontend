"use client";

import React from "react";
import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { ArrowRight } from "lucide-react";

export function SolutionsPlacements() {
  const categories = [
    {
      category: "Placements Financiers",
      items: [
        { title: "Assurance-Vie", slug: "assurance-vie" },
        { title: "Contrat de Capitalisation", slug: "contrat-capitalisation" },
        { title: "Plan Épargne Retraite (PER)", slug: "plan-epargne-retraite" },
        { title: "CTO & PEA", slug: "cto-pea" },
      ],
    },
    {
      category: "Placements Immobiliers",
      items: [
        { title: "SCPI / Pierre-Papier", slug: "scpi" },
        { title: "Investissements Immobiliers", slug: "investissements-immobiliers" },
        { title: "Bois, Forêts & Vignobles", slug: "bois-forets-vignobles" },
      ],
    },
    {
      category: "Non-coté / Private Equity",
      items: [
        { title: "Capital-Investissement", slug: "capital-investissement" },
        { title: "Club Deals", slug: "club-deals" },
        { title: "Loi Girardin", slug: "loi-girardin" },
      ],
    },
    {
      category: "Solutions de Prévoyance",
      items: [
        { title: "Prévoyance Individuelle", slug: "prevoyance" },
        { title: "Mutuelle Santé", slug: "mutuelle-sante" },
        { title: "Plan Épargne Entreprise", slug: "plan-epargne-entreprise" },
      ],
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-[#E8E2DC]/50 text-brand-blue-deep px-4 md:px-8 lg:px-page">
      <div className="max-w-7xl mx-auto space-y-12">
        
        <div>
          <h2 className="text-xs sm:text-sm font-serif font-bold tracking-widest text-brand-blue-deep uppercase">
            NOS SOLUTIONS PLACEMENTS
          </h2>
          <div 
            className="w-12 h-[2px] my-3" 
            style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
          />
        </div>

        {/* Grille 4 colonnes beige */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <FadeIn key={cat.category} direction="up" delay={0.1 * index}>
              <div className="bg-white/80 backdrop-blur-sm p-8 h-full flex flex-col justify-between border border-gray-200/60 shadow-sm hover:shadow-md transition-all">
                <div className="space-y-6">
                  <h3 className="text-lg font-serif font-semibold text-brand-blue-deep border-b border-gray-200 pb-3">
                    {cat.category}
                  </h3>

                  <ul className="space-y-3">
                    {cat.items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/solutions/${item.slug}`}
                          className="inline-flex items-center gap-2 text-xs sm:text-sm text-gray-700 hover:text-brand-blue-deep font-light transition-colors group"
                        >
                          <span className="text-brand-blue-deep group-hover:translate-x-0.5 transition-transform">
                            →
                          </span>
                          <span>{item.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 flex justify-end">
                  <div className="w-8 h-8 rounded-full border border-brand-blue-deep/20 flex items-center justify-center text-brand-blue-deep">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}