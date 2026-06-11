"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { ArrowUpRight, TrendingUp, Layers, Award, Shield, Activity, Sliders, Compass, Sparkles, Eye, HelpCircle, Heart, Briefcase, Gift } from "lucide-react";

export function SolutionsGrid() {
  const solutions = [
    { slug: "assurance-vie", title: "Assurance-Vie", excerpt: "Performance, souplesse & transmission ", icon: <TrendingUp className="w-5 h-5 text-brand-yellow" />, img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=500" },
    { slug: "contrat-capitalisation", title: "Contrat de Capitalisation", excerpt: "L’art de transmettre sans rupture", icon: <Layers className="w-5 h-5 text-brand-yellow" />, img: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=500" },
    { slug: "plan-epargne-retraite", title: "Plan Épargne Retraite (PER)", excerpt: "Structurer aujourd’hui. Préserver demain", icon: <Award className="w-5 h-5 text-brand-yellow" />, img: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=500" },
    { slug: "prevoyance", title: "Prévoyance", excerpt: "Anticiper l’imprévisible. Protéger l’essentiel", icon: <Shield className="w-5 h-5 text-brand-yellow" />, img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=500" },
    { slug: "mutuelle-sante", title: "Mutuelle Santé", excerpt: " Combler les écarts. Sécuriser votre quotidien", icon: <Activity className="w-5 h-5 text-brand-yellow" />, img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=500" },
    { slug: "cto-pea", title: "Compte-titres ordinaire & PEA", excerpt: " Liberté d’allocation & optimisation fiscale", icon: <Sliders className="w-5 h-5 text-brand-yellow" />, img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=500" },
    { slug: "scpi", title: "SCPI / Pierre-Papier", excerpt: "L’immobilier institutionnel, sans la gestion", icon: <Compass className="w-5 h-5 text-brand-yellow" />, img: "/scpi.jpg" },
    { slug: "capital-investissement", title: "Capital-Investissement & Private Equity", excerpt: "Financer l’innovation, Capturer la valeur", icon: <Sparkles className="w-5 h-5 text-brand-yellow" />, img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=500" },
    { slug: "bois-forets-vignobles", title: "Bois, Forêts & Vignobles", excerpt: "L'actif réel, patient et résilient", icon: <Eye className="w-5 h-5 text-brand-yellow" />, img: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=500" },
    { slug: "club-deals", title: "Club Deals", excerpt: "Opportunités ciblées & rendement accéléré", icon: <HelpCircle className="w-5 h-5 text-brand-yellow" />, img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=500" },
    { slug: "loi-girardin", title: "Loi Girardin", excerpt: "Défiscalisation responsable & impact ultramarin", icon: <Heart className="w-5 h-5 text-brand-yellow" />, img: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=500" },
    { slug: "plan-epargne-entreprise", title: "Plan d'Épargne Entreprise", excerpt: " Épargner avec son employeur, construire son avenir", icon: <Briefcase className="w-5 h-5 text-brand-yellow" />, img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=500" },
    { slug: "investissements-immobiliers", title: "Investissements Immobiliers", excerpt: "Générer des revenus. Construire du patrimoine", icon: <Gift className="w-5 h-5 text-brand-yellow" />, img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=500" }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full">
      {solutions.map((sol, index) => (
        <FadeIn key={sol.slug} direction="up" delay={0.05 * (index % 3)}>
          <Link href={`/solutions/${sol.slug}`} className="group block relative w-full h-[260px] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-brand-blue-deep/5 bg-brand-blue-deep">
            
            {/* Image de fond avec zoom au survol */}
            <Image 
              src={sol.img} 
              alt={sol.title} 
              fill 
              className="object-cover group-hover:opacity-20 group-hover:scale-105 transition-all duration-700 ease-out"
              sizes="(max-w: 768px) 100vw, 33vw"
            />

            {/* Overlay dégradé constant */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-deep via-brand-blue-deep/60 to-transparent" />

            {/* Contenu textuel de la carte */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between items-start z-10">
              
              {/* Badge icône */}
              <div className="p-2.5 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 group-hover:bg-brand-yellow/20 group-hover:border-brand-yellow/30 transition-colors duration-300">
                {sol.icon}
              </div>

              {/* Bloc Textes du bas */}
              <div className="w-full space-y-2">
                <div className="flex items-center justify-between w-full">
                  <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-brand-yellow transition-colors duration-300">
                    {sol.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-brand-yellow group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0 ml-2" />
                </div>
                {/* <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed line-clamp-2">
                  {sol.excerpt}
                </p> */}
              </div>

            </div>
          </Link>
        </FadeIn>
      ))}
    </div>
  );
}