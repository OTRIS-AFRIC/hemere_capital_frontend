"use client";

import React from "react";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";

export function GenesisSection() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-24 px-4 md:px-8 lg:px-page bg-brand-blue-deep text-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Contenu Texte */}
        <div className="lg:col-span-7 space-y-6">
          <FadeIn direction="up" delay={0.2}>
            <span className="text-xs md:text-sm font-bold tracking-widest text-brand-yellow uppercase block">
              Qui sommes-nous
            </span>
          </FadeIn>
          
          <FadeIn direction="up" delay={0.3}>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              L'union de l'expérience <br />
              <span className="text-brand-yellow font-accent italic font-normal">et de l'indépendance.</span>
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={0.4}>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed font-light pt-4 border-t border-white/10">
              HEMERE CAPITAL est née d’une vision partagée du conseil après 15 ans d’expertise au sein de structures de référence. Dirigé par Emmanuel SALÉ, le cabinet privilégie une approche directe, pédagogique et confidentielle.
            </p>
            <p className="text-base md:text-lg text-white/70 leading-relaxed font-light mt-4">
              Nous ne vendons pas de produits, nous bâtissons des solutions pour répondre à des objectifs.
            </p>
          </FadeIn>
        </div>

        {/* Contenu Visuel (L'Image d'architecture validée) */}
        <div className="lg:col-span-5 relative h-[350px] sm:h-[450px] lg:h-[500px] w-full">
          <FadeIn direction="left" delay={0.4} className="w-full h-full">
            <div className="w-full h-full relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
              <Image
                src="/1123.jpg" 
                alt="Rigueur et clarté architecturale - HEMERE CAPITAL"
                fill
                className="object-cover object-right-top"
                priority
              />
            </div>
          </FadeIn>
        </div>

      </div>
    </section>
  );
}