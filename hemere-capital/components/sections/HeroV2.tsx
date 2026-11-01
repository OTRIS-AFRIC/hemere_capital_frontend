"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Star, Sparkles, Building, LineChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/FadeIn";

export function HeroV2() {
  return (
    <section className="relative pt-32 pb-16 lg:pt-48 lg:pb-40 overflow-hidden px-4 md:px-8 lg:px-page bg-brand-blue-deep flex items-center min-h-[90vh]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">

        {/* Left Content - Réduit à 5 colonnes sur 12 */}
        <div className="lg:col-span-4 relative mt-8 sm:mt-12 lg:mt-0 h-[300px] sm:h-[400px] lg:h-[500px] flex items-center justify-center w-full">

          <div className="absolute top-1/2 left-0 w-full h-32 bg-brand-yellow/5 -rotate-6 -translate-y-1/2 -z-10" />

          <FadeIn direction="left" delay={0.3} className="relative z-10 w-full h-full max-w-[280px] sm:max-w-none sm:w-[80%] sm:h-[80%] lg:w-full lg:h-full">
            <div className="w-full h-full relative">
              <Image
                src="/logohemereclair.jpg"
                alt="HEMERE CAPITAL"
                fill
                className="object-contain"
                priority
              />
            </div>
          </FadeIn>

        </div>

        {/* Right Content - Élargi à 7 colonnes sur 12 */}
        <div className="lg:col-span-8 relative z-10 text-center lg:text-left w-full">

          <FadeIn direction="up" delay={0.2}>
            {/* Changement de taille et tracking pour forcer la ligne unique sur desktop */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.8rem] xl:text-[4.2rem] font-bold leading-[1.15] sm:leading-[1.05] mb-6 sm:mb-8 text-white tracking-tight whitespace-nowrap lg:whitespace-normal">
              L’expertise patrimoniale <br className="hidden sm:block lg:hidden" />
              <span className="text-brand-yellow block lg:inline lg:mt-2">au service de vos ambitions</span>
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={0.3}>
            <p className="text-base sm:text-lg text-white/70 mb-8 sm:mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light text-justify lg:text-left">
              Inspiré par la clarté et guidé par l’expertise, notre cabinet transforme la complexité patrimoniale en solutions structurées et lumineuses.
            </p>
          </FadeIn>

          {/* Alignement des boutons à gauche sur grand écran pour aller avec le texte */}
          <FadeIn direction="up" delay={0.4} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 mt-6">
            <Button size="lg" className="w-full sm:w-auto bg-brand-yellow hover:bg-brand-yellow-dark text-black font-bold px-8 py-7 text-lg rounded-xl shadow-lg transition-all active:scale-95">
              Prendre rendez-vous
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto border border-white/20 text-white hover:bg-white/5 font-medium px-8 py-7 text-lg rounded-xl transition-all bg-transparent">
              Découvrir l'approche
            </Button>
          </FadeIn>

        </div>

      </div>
    </section>
  );
}
