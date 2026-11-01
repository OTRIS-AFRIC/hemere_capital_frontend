"use client";

import React from "react";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";

export function GenesisSection() {
  return (
    <section className="relative w-full h-[320px] sm:h-[400px] md:h-[450px] flex items-center justify-start overflow-hidden">
      <Image
        src="/hero.jpg"
        alt="Qui sommes-nous - Héméré Capital"
        fill
        priority
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#313E45]/80 mix-blend-multiply" aria-hidden="true" />
      <div className="absolute inset-0 bg-black/40" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-page w-full relative z-10 text-white">
        <FadeIn direction="up">
          <span className="text-xs font-serif font-bold tracking-widest text-[#f1ca73] uppercase block mb-3">
            NOTRE HISTOIRE
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-bold tracking-wider uppercase mb-3">
            L&apos;UNION DE L&apos;EXPÉRIENCE ET DE L&apos;INDÉPENDANCE
          </h1>
          <p className="text-base sm:text-xl text-gray-200 font-light max-w-2xl">
            Héméré Capital est née d’une vision partagée du conseil après des années d’expertise au sein de structures de référence.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}