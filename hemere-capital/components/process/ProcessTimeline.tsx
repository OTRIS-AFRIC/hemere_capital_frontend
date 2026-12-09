"use client";

import { motion, Variants } from "framer-motion";
import { Handshake, Search, Compass, RefreshCw } from "lucide-react";

export function ProcessTimeline() {
  const steps = [
    {
      number: "01",
      icon: <Handshake className="w-4 h-4 md:w-5 h-5 text-brand-blue-deep" />,
      title: "Rencontre",
      description: "Nous prenons le temps de vous connaître afin de comprendre votre histoire, votre situation et vos objectifs.",
      tag: "Écoute"
    },
    {
      number: "02",
      icon: <Search className="w-4 h-4 md:w-5 h-5 text-brand-blue-deep" />,
      title: "Diagnostic",
      description: "Nous analysons avec précision l’ensemble des informations que vous nous transmettez pour établir une vision claire de votre situation.",
      tag: "Analyse"
    },
    {
      number: "03",
      icon: <Compass className="w-4 h-4 md:w-5 h-5 text-brand-blue-deep" />,
      title: "Stratégie",
      description: "Nous élaborons une stratégie personnalisée en proposant des solutions et des orientations adaptées à vos besoins.",
      tag: "Sur-mesure"
    },
    {
      number: "04",
      icon: <RefreshCw className="w-4 h-4 md:w-5 h-5 text-brand-blue-deep" />,
      title: "Suivi",
      description: "Nous assurons un accompagnement dans la durée, avec au minimum un rendez-vous annuel pour ajuster votre stratégie.",
      tag: "Pérennité"
    }
  ];

  const cardVariants: Variants = {
    hidden: { 
      opacity: 0, 
      y: 40 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.6, 
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <div className="relative w-full py-4 select-none overflow-hidden">

      {/* HALO DE LUMIÈRE DISCRET */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] bg-brand-yellow/5 rounded-full blur-[60px] pointer-events-none z-0" />

      <div className="relative max-w-5xl mx-auto px-2 sm:px-4 z-10">

        {/* LIGNE CENTRALE : Fixée du premier au dernier nœud */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[24px] sm:top-[32px] bottom-[24px] sm:bottom-[32px] w-[1px] bg-gradient-to-b from-brand-yellow via-brand-blue-deep/30 to-brand-blue-deep/10 z-0" />

        {/* CONTENEUR SIMPLE SANS SE DECLENCHER GLOBALEMENT */}
        <div className="space-y-4 sm:space-y-6 relative z-10">
          {steps.map((step, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                // viewport individuel : déclenche la carte uniquement quand elle entre dans l'écran
                viewport={{ once: true, margin: "-80px", amount: 0.3 }}
                className={`flex items-start relative w-full ${isEven ? "flex-row" : "flex-row-reverse"
                  }`}
              >

                {/* 1. BLOC CARD */}
                <div className={`w-1/2 ${isEven ? "pr-5 sm:pr-8 md:pr-10" : "pl-5 sm:pl-8 md:pl-10"}`}>
                  <div className="group relative bg-white border border-brand-blue-deep/5 rounded-xl p-3 sm:p-5 transition-all duration-300 hover:border-brand-yellow/40 hover:shadow-[0_8px_25px_rgba(0,0,0,0.03)] flex flex-col justify-between min-h-[110px] sm:min-h-[130px]">

                    <div>
                      {/* Entête avec numéros */}
                      <div className="flex items-center justify-between mb-1.5 sm:mb-2.5">
                        <span className="text-sm sm:text-lg font-black font-serif text-brand-yellow transition-colors">
                          {step.number}
                        </span>
                      </div>

                      {/* Titre */}
                      <h3 className="text-xs sm:text-base font-bold tracking-tight text-brand-blue-deep mb-1 group-hover:text-brand-yellow transition-colors">
                        {step.title}
                      </h3>

                      {/* Description */}
                      <p className="text-[10px] sm:text-xs md:text-sm text-black font-light leading-normal sm:leading-relaxed line-clamp-3 sm:line-clamp-none">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. LE NOEUD CENTRAL */}
                <div className="absolute left-1/2 -translate-x-1/2 top-[24px] sm:top-[32px] flex items-center justify-center z-20">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-white border border-brand-blue-deep/10 flex items-center justify-center shadow-md transition-shadow group-hover:shadow-[0_0_10px_rgba(212,163,89,0.3)]"
                  >
                    {step.icon}
                  </motion.div>
                </div>

                {/* 3. ESPACE VIDE POUR COUVRIR L'AUTRE MOITIÉ */}
                <div className="w-1/2" />

              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}