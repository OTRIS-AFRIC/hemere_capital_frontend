"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/motion/FadeIn";
import { Handshake, Search, Compass, RefreshCw } from "lucide-react";

export function ProcessTimeline() {
  const steps = [
    {
      number: "01",
      icon: <Handshake className="w-8 h-8 text-brand-blue-deep" />,
      title: "Rencontre",
      description: "Nous prenons le temps de vous connaître afin de comprendre votre histoire, votre situation et vos objectifs."
    },
    {
      number: "02",
      icon: <Search className="w-8 h-8 text-brand-blue-deep" />,
      title: "Diagnostic",
      description: "Nous analysons avec précision l’ensemble des informations que vous nous transmettez pour établir une vision claire de votre situation."
    },
    {
      number: "03",
      icon: <Compass className="w-8 h-8 text-brand-blue-deep" />,
      title: "Stratégie",
      description: "Nous élaborons une stratégie personnalisée en proposant des solutions et des orientations adaptées à vos besoins."
    },
    {
      number: "04",
      icon: <RefreshCw className="w-8 h-8 text-brand-blue-deep" />,
      title: "Suivi",
      description: "Nous assurons un accompagnement dans la durée, avec au minimum un rendez-vous annuel pour ajuster votre stratégie."
    }
  ];

  return (
    <div className="relative w-full">
      
      {/* Ligne lumineuse horizontale conductrice (cachée sur mobile, visible sur lg) */}
      <div className="absolute top-[75px] left-[12.5%] right-[12.5%] h-0.5 bg-white/10 hidden lg:block z-0">
        {/* Effet de flux lumineux animé qui traverse la ligne */}
        <motion.div 
          initial={{ left: "-100%" }}
          animate={{ left: "100%" }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent via-brand-yellow to-transparent"
        />
      </div>

      {/* Grille des étapes */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
        {steps.map((step, index) => (
          <FadeIn key={index} direction="up" delay={0.2 + index * 0.1} className="relative group">
            
            {/* Conteneur principal de la carte (Inspiré des cartes grises de image_962701.jpg) */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center h-full transition-all duration-300 hover:border-brand-yellow/30 hover:bg-white/[0.08] relative">
              
              {/* Bulle d'étape numérotée absolue */}
              <span className="absolute top-4 right-4 text-xs font-bold font-mono text-white/20 tracking-wider">
                {step.number}
              </span>

              {/* Conteneur de l'icône avec point de connexion (Inspiré des nœuds lumineux du schéma) */}
              <div className="relative mb-6">
                <div className="p-4 bg-white rounded-2xl shadow-lg relative z-10 group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>
                {/* Point lumineux de connexion */}
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-brand-yellow opacity-0 group-hover:opacity-100 transition-opacity hidden lg:block shadow-[0_0_10px_#fff]" />
              </div>

              {/* Titre de l'étape */}
              <h3 className="text-xl font-bold tracking-tight mb-4 text-white group-hover:text-brand-yellow transition-colors">
                {step.title}
              </h3>

              {/* Description de l'étape */}
              <p className="text-sm sm:text-base text-white/70 font-light leading-relaxed mt-auto">
                {step.description}
              </p>

            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}