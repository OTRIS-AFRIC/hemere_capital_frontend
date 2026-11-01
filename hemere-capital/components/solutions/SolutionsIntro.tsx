"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { ChevronRight, Home } from "lucide-react";

export function SolutionsIntro() {
  return (
    <section className="py-12 md:py-20 max-w-7xl mx-auto px-4 md:px-8 lg:px-page">
      {/* Fil d'Ariane */}
      <nav className="flex items-center space-x-2 text-xs md:text-sm text-gray-500 font-light mb-8">
        <Link href="/" className="hover:text-brand-blue-deep flex items-center gap-1">
          <Home className="w-3.5 h-3.5" />
        </Link>
        <ChevronRight className="w-3 h-3 text-gray-400" />
        <span className="text-brand-blue-deep font-semibold">Nos Solutions</span>
      </nav>

      {/* Grid 2 colonnes (Média à gauche, Texte à droite) */}
     <div className="relative flex flex-col lg:flex-row items-center justify-start w-full">
  
  {/* 1. IMAGE / VISUEL (Arrière-plan : z-10) */}
  <div className="w-full lg:w-[48%] h-[280px] sm:h-[360px] md:h-[400px] relative z-10 shrink-0 overflow-hidden shadow-xl">
    <Image
      src="/besoin.jpg"
      alt="Présentation Solutions HEMERE CAPITAL"
      fill
      className="object-cover object-center"
    />
  </div>

  {/* 2. CARTE TEXTUELLE (Premier plan : z-20 avec fond beige à chevauchement) */}
  <div 
    className="w-full lg:w-[60%] p-8 sm:p-12 md:p-14 z-20 relative my-auto -mt-10 lg:mt-0 lg:-ml-[10%] lg:pl-[12%] bg-[#E8E2DC]/90 backdrop-blur-md text-brand-blue-deep shadow-2xl"
  >
    <FadeIn direction="up">
      <h2 className="text-xs font-serif font-bold tracking-widest text-brand-blue-deep uppercase mb-3">
        EXPERTISES HEMERE CAPITAL
      </h2>
      <div 
        className="w-12 h-[2px] my-3" 
        style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
      />
      
      <p className="text-base sm:text-lg text-brand-blue-deep font-serif leading-relaxed">
        HEMERE CAPITAL accompagne ses clients dans la structuration, la valorisation et la transmission de leur patrimoine grâce à une approche globale, indépendante et rigoureuse.
      </p>
      
      <p className="text-sm sm:text-base text-brand-blue-deep/80 font-light leading-relaxed pt-3">
        Chaque situation patrimoniale est unique. C’est pourquoi nous élaborons des stratégies sur-mesure, fondées sur une analyse transversale de vos enjeux civils, fiscaux et financiers.
      </p>
    </FadeIn>
  </div>

</div>
    </section>
  );
}