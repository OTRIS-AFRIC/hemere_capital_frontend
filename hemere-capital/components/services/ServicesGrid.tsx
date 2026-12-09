"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { 
  TrendingUp, 
  Percent, 
  Coins, 
  Heart, 
  ShieldAlert, 
  Briefcase, 
  Gift, 
  ArrowRight 
} from "lucide-react";

export function ServicesGrid() {
  const services = [
    {
      title: "Votre Patrimoine",
      slug: "votre-patrimoine",
      description: "Développez votre patrimoine en diversifiant vos actifs financiers et immobiliers avec précision.",
      icon: <TrendingUp className="w-5 h-5 text-[#f1ca73]" />,
    },
    {
      title: "Votre Fiscalité",
      slug: "votre-fiscalite",
      description: "Maîtrisez votre pression fiscale via des dispositifs pertinents et optimisés.",
      icon: <Percent className="w-5 h-5 text-[#f1ca73]" />,
    },
    {
      title: "Revenus Complémentaires",
      slug: "revenus-complementaires",
      description: "Organisez votre épargne pour générer des rentes immédiates ou futures de manière pérenne.",
      icon: <Coins className="w-5 h-5 text-[#f1ca73]" />,
    },
    {
      title: "Votre Famille",
      slug: "votre-famille",
      description: "Protégez votre famille et anticipez sereinement tous les aléas de la vie.",
      icon: <Heart className="w-5 h-5 text-[#f1ca73]" />,
    },
    {
      title: "Votre Retraite",
      slug: "votre-retraite",
      description: "Anticipez la baisse de vos revenus pour maintenir durablement votre train de vie.",
      icon: <ShieldAlert className="w-5 h-5 text-[#f1ca73]" />,
    },
    {
      title: "Vos Projets",
      slug: "vos-projets",
      description: "Tirez parti intelligemment et stratégiquement de l’effet de levier du crédit.",
      icon: <Briefcase className="w-5 h-5 text-[#f1ca73]" />,
    },
    {
      title: "Transmission",
      slug: "transmission",
      description: "Préparez l’avenir pour protéger et transmettre durablement à ceux qui comptent.",
      icon: <Gift className="w-5 h-5 text-[#f1ca73]" />,
    }
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => {
          // Alternance visuelle de style (Cartes Bleu Profond / Cartes Beiges) à l'instar des pages Laplace
          const isDark = index % 2 === 0;

          return (
            <FadeIn key={service.slug} direction="up" delay={0.05 * index}>
              <Link 
                href={`/services/${service.slug}`}
                className={`p-8 h-full flex flex-col justify-between transition-all duration-300 group border ${
                  isDark 
                    ? "text-white border-transparent" 
                    : "bg-[#E8E2DC]/60 text-brand-blue-deep border-gray-200/60 hover:bg-[#E8E2DC]"
                }`}
                style={isDark ? { backgroundColor: "var(--brand-blue-deep, #313E45)" } : {}}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`p-2.5 rounded-none ${isDark ? "bg-white/10" : "bg-brand-blue-deep/10"}`}>
                      {service.icon}
                    </div>
                    <span className="text-[10px] font-serif uppercase tracking-widest opacity-60">
                      0{index + 1} / 07
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-semibold tracking-tight uppercase group-hover:text-[#f1ca73] transition-colors">
                    {service.title}
                  </h3>

                  <div 
                    className="w-8 h-[2px]" 
                    style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
                  />

                  <p className={`text-sm font-light leading-relaxed ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                    {service.description}
                  </p>
                </div>

                <div className="pt-8 flex items-center justify-between text-xs font-serif uppercase tracking-wider pt-4 border-t border-current/10 mt-6">
                  <span className="group-hover:translate-x-1 transition-transform">Découvrir l&apos;offre</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    isDark 
                      ? "border border-white/20 group-hover:bg-[#f1ca73] group-hover:text-brand-blue-deep" 
                      : "border border-brand-blue-deep/20 group-hover:bg-brand-blue-deep group-hover:text-white"
                  }`}>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            </FadeIn>
          );
        })}
      </div>
    </div>
  );
}