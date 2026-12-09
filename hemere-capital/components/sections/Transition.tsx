"use client";

import React from "react";
import { FadeIn } from "@/components/motion/FadeIn";
import { motion } from "framer-motion";
import { ChevronRight, Home } from "lucide-react";

export function Transition() {
  return (
    <section className="py-12 md:py-20 bg-white text-brand-blue-deep px-4 md:px-8 lg:px-page overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Fil d'Ariane / Breadcrumb */}
        <FadeIn className="mb-8 md:mb-12" direction="down">
          <nav className="flex items-center space-x-2 text-xs md:text-sm text-gray-500 font-light">
            <Home className="w-3.5 h-3.5 text-gray-400" />
            <ChevronRight className="w-3 h-3 text-gray-400" />
            <span className="text-gray-700 font-medium">HEMERE CAPITAL</span>
          </nav>
        </FadeIn>

        {/* 
          Conteneur Flex aligné au centre verticalement (items-center) 
          C'est ce qui garantit le centrage de la section de gauche sur celle de droite.
        */}
        <div className="relative flex flex-col lg:flex-row items-center justify-start w-full">
          
          {/* 1. Média (Gauche) - Centré verticalement avec une hauteur fixe ou proportionnelle */}
          <div className="w-full lg:w-[45%] h-[300px] sm:h-[380px] md:h-[420px] relative z-20 shrink-0">
            <FadeIn className="w-full h-full" direction="right">
              <div className="w-full h-full relative overflow-hidden shadow-2xl">
                <video
                  src="/philo2.mp4"
                  className="absolute inset-0 w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </div>
            </FadeIn>
          </div>

          {/* 2. Bloc Beige (Droite) - S'étend et intègre le chevauchement (lg:-ml-[8%]) */}
          <div className="w-full lg:w-[63%] bg-[#E8E2DC]/70 backdrop-blur-sm relative z-10 
                          -mt-10 lg:mt-0 lg:-ml-[8%] 
                          p-8 sm:p-12 md:p-16 lg:pl-[12%] 
                          flex flex-col justify-center my-auto">
            <div className="space-y-6 max-w-xl">
              
              {/* Titre animé en majuscules (Style Serif Prestige) */}
              <FadeIn direction="up">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-serif tracking-wide text-brand-blue-deep leading-snug uppercase">
                  {"Parce que votre patrimoine est ".split(" ").map((word, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: false, margin: "-100px" }}
                      transition={{ duration: 0.25, delay: i * 0.08 }}
                      className="inline-block mr-1.5"
                    >
                      {word}
                    </motion.span>
                  ))}
                  <span className="font-bold inline-block">
                    {"l'histoire d'une vie".split(" ").map((word, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: false, margin: "-100px" }}
                        transition={{ duration: 0.25, delay: 0.5 + i * 0.08 }}
                        className="inline-block mr-1.5"
                      >
                        {word}
                      </motion.span>
                    ))}
                  </span>
                  {", il mérite une attention qui dépasse la gestion technique."
                    .split(" ")
                    .map((word, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: false, margin: "-100px" }}
                        transition={{ duration: 0.25, delay: 0.9 + i * 0.08 }}
                        className="inline-block mr-1.5"
                      >
                        {word}
                      </motion.span>
                    ))}
                </h2>
              </FadeIn>

              {/* Ligne de séparation dorée */}
              <FadeIn direction="up">
                <div 
                  className="w-16 h-[2px]" 
                  style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
                />
              </FadeIn>

              {/* Paragraphes de présentation */}
              <FadeIn direction="up">
                <div className="space-y-4 text-sm sm:text-base md:text-lg text-brand-blue-deep/90 font-light leading-relaxed">
                  <p>
                    Chez HEMERE CAPITAL, nous lions agilité indépendante et rigueur des standards financiers.
                  </p>
                  <p>
                    Découvrez une relation où la proximité humaine devient le levier de votre performance.
                  </p>
                </div>
              </FadeIn>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}