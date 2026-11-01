"use client";

import React from "react";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";

export function SolutionsHero() {
  return (
    <section className="relative w-full h-[320px] sm:h-[400px] md:h-[450px] flex items-center justify-start overflow-hidden">
      <Image
        src="/hero.jpg"
        alt="HEMERE CAPITAL - Nos Solutions"
        fill
        priority
        className="object-cover object-center"
      />
      {/* Overlay bleu sombre avec teinte de marque */}
      <div 
        className="absolute inset-0 bg-[#313E45]/80 mix-blend-multiply" 
        aria-hidden="true" 
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-page w-full relative z-10 text-white">
        <FadeIn direction="up">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-bold tracking-wider uppercase mb-3">
            NOS SOLUTIONS
          </h1>
          <p className="text-base sm:text-xl text-gray-200 font-light max-w-2xl">
            Conseils & placements pour votre stratégie d&apos;investissement
          </p>
        </FadeIn>
      </div>
    </section>
  );
}