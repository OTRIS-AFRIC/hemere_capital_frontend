"use client";

import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import { 
  TrendingUp, 
  Percent, 
  Coins, 
  Heart, 
  ShieldAlert, 
  Briefcase, 
  Gift 
} from "lucide-react";

export function ServicesGrid() {
  const services = [
    {
      title: "Votre Patrimoine",
      description: "Développez votre patrimoine en diversifiant vos actifs financiers et immobiliers avec précision.",
      icon: <TrendingUp className="w-8 h-8 text-brand-yellow" />,
      // Visuel suggéré : Un détail architectural moderne et géométrique, lignes pures.
      imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop" 
    },
    {
      title: "Votre Fiscalité",
      description: "Maîtrisez votre pression fiscale via des dispositifs pertinents.",
      icon: <Percent className="w-8 h-8 text-brand-yellow" />,
      // Visuel suggéré : Un jeu d'ombres et de lumières épuré sur du marbre ou du béton.
      imageUrl: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Revenus Complémentaires",
      description: "Organisez votre épargne pour générer des rentes immédiates ou futures de manière pérenne.",
      icon: <Coins className="w-8 h-8 text-brand-yellow" />,
      // Visuel suggéré : Reflets dorés sur l'eau ou structure métallique d'un gratte-ciel de jour.
      imageUrl: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Votre Famille",
      description: "Protégez votre famille et anticipez les aléas de la vie.",
      icon: <Heart className="w-8 h-8 text-brand-yellow" />,
      // Visuel suggéré : Un intérieur de villa baigné de lumière, chaleureux et minimaliste.
      imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Votre Retraite",
      description: "Anticipez la baisse de revenus pour maintenir sereinement votre train de vie.",
      icon: <ShieldAlert className="w-8 h-8 text-brand-yellow" />,
      // Visuel suggéré : Un paysage de fin de journée, calme, avec des textures minérales.
      imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Vos Projets",
      description: "Tirez parti intelligemment de l’effet de levier du crédit.",
      icon: <Briefcase className="w-8 h-8 text-brand-yellow" />,
      // Visuel suggéré : Une verrière ou des escaliers d'un bâtiment d'affaires prestigieux.
      imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Transmission Patrimoniale",
      description: "Préparez l’avenir pour protéger durablement ceux qui comptent pour vous.",
      icon: <Gift className="w-8 h-8 text-brand-yellow" />,
      // Visuel suggéré : Une œuvre d'art abstraite ou une sculpture intemporelle dans un hall.
      imageUrl: "/transmission-patrimoniale.avif"
    }
  ];

  return (
    <div className="flex flex-wrap justify-center gap-8 w-full">
      {services.map((service, index) => {
        return (
          <FadeIn 
            key={index} 
            direction="up" 
            delay={0.1 + index * 0.05}
            className="w-full sm:w-[calc(50%-16px)] lg:w-[calc(25%-24px)] min-w-[250px] h-[320px] [perspective:1000px] group"
          >
            <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] cursor-pointer">
              
              {/* ================= RECTO ================= */}
              <div className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden [backface-visibility:hidden] shadow-md border border-brand-blue-deep/5">
                <Image 
                  src={service.imageUrl}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-w: 768px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-deep via-brand-blue-deep/50 to-transparent" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end items-start z-10">
                  <div className="p-2.5 bg-white/10 backdrop-blur-md rounded-xl mb-4 border border-white/10">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {service.title}
                  </h3>
                  <span className="text-xs text-brand-yellow mt-2 font-medium tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Découvrir la solution &rarr;
                  </span>
                </div>
              </div>

              {/* ================= VERSO ================= */}
              <div className="absolute inset-0 w-full h-full rounded-2xl bg-brand-blue-deep p-8 flex flex-col justify-between items-start [backface-visibility:hidden] [transform:rotateY(180deg)] shadow-xl border border-white/10">
                <div className="w-full flex justify-between items-center border-b border-white/10 pb-4">
                  <h4 className="text-base font-bold text-brand-yellow uppercase tracking-wider">
                    {service.title}
                  </h4>
                  <div className="opacity-60">{service.icon}</div>
                </div>

                <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed my-auto">
                  {service.description}
                </p>
              </div>

            </div>
          </FadeIn>
        );
      })}
    </div>
  );
}