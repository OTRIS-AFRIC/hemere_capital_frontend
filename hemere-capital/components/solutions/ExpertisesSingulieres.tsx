"use client";

import React from "react";
import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { ArrowRight } from "lucide-react";

export function ExpertisesSingulieres() {
  const expertises = [
    {
      title: "Accompagnement du dirigeant d'entreprise",
      description:
        "De la création à la transmission de votre entreprise, nous vous guidons sur tous vos enjeux patrimoniaux.",
      slug: "dirigeants-entreprise",
    },
    {
      title: "Accompagnement des expatriés",
      description:
        "Solutions dédiées à la mobilité internationale : civil, fiscalité, retraite et investissements.",
      slug: "expatries",
    },
    {
      title: "Accompagnement des sportifs professionnels",
      description:
        "Conseil sur-mesure avant, pendant et après la carrière sportive de haut niveau.",
      slug: "sportifs-professionnels",
    },
    {
      title: "Accompagnement des majeurs protégés",
      description:
        "Maîtrise complète des spécificités juridiques et humaines pour les mesures de protection.",
      slug: "majeurs-proteges",
    },
    {
      title: "Accompagnement des associations & fondations",
      description:
        "Développement long terme et gestion financière adaptée au monde associatif.",
      slug: "associations-fondations",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white text-brand-blue-deep px-4 md:px-8 lg:px-page">
      <div className="max-w-7xl mx-auto space-y-12">
        
        <div>
          <h2 className="text-xs sm:text-sm font-serif font-bold tracking-widest text-brand-blue-deep uppercase">
            NOS EXPERTISES SINGULIÈRES
          </h2>
          <div 
            className="w-12 h-[2px] my-3" 
            style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
          />
        </div>

        {/* Ligne du haut : 3 cartes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {expertises.slice(0, 3).map((item, index) => (
            <FadeIn key={item.slug} direction="up" delay={0.1 * index}>
              <CardItem item={item} />
            </FadeIn>
          ))}
        </div>

        {/* Ligne du bas : 2 cartes centrées */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {expertises.slice(3, 5).map((item, index) => (
            <FadeIn key={item.slug} direction="up" delay={0.1 * (index + 3)}>
              <CardItem item={item} />
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}

function CardItem({ item }: { item: { title: string; description: string; slug: string } }) {
  return (
    <div className="p-8 bg-[#F8F9FA] border border-gray-100 hover:border-brand-blue-deep/20 hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-full group">
      <div className="space-y-4">
        <h3 className="text-lg font-serif font-semibold text-brand-blue-deep group-hover:text-brand-blue-muted transition-colors">
          {item.title}
        </h3>
        <p className="text-sm text-gray-600 font-light leading-relaxed">
          {item.description}
        </p>
      </div>

      <div className="pt-6 flex justify-end">
        <Link
          href={`/solutions/${item.slug}`}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-blue-deep"
        >
          <span>Découvrir</span>
          <div className="w-8 h-8 rounded-full border border-brand-blue-deep/30 flex items-center justify-center group-hover:bg-brand-blue-deep group-hover:text-white transition-all">
            <ArrowRight className="w-4 h-4" />
          </div>
        </Link>
      </div>
    </div>
  );
}