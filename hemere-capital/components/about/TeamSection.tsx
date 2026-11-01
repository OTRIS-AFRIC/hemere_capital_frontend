"use client";

import React from "react";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";

export function TeamSection() {
  return (
    <section className="py-16 md:py-24 bg-[#E8E2DC]/50 px-4 md:px-8 lg:px-page">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5 h-[320px] sm:h-[400px] relative overflow-hidden shadow-xl order-2 lg:order-1">
          <Image
            src="/hero.jpg"
            alt="Équipe Héméré Capital"
            fill
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
          <FadeIn direction="up">
            <h2 className="text-xs font-serif font-bold tracking-widest text-brand-blue-deep uppercase">
              EXPERTISE COLLABORATIVE
            </h2>
            <div className="w-12 h-[2px] my-3" style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }} />
            <h3 className="text-2xl sm:text-3xl font-serif font-semibold uppercase text-brand-blue-deep">
              Un écosystème d&apos;experts dédiés à votre patrimoine
            </h3>
            <p className="text-sm sm:text-base text-gray-700 font-light leading-relaxed pt-2">
              Parce que la gestion d&apos;un patrimoine d&apos;envergure nécessite des compétences transversales, nous mobilisons un réseau d&apos;experts rigoureusement sélectionnés : notaires patrimoniaux, avocats fiscalistes, experts-comptables et sociétés de gestion partenaires.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}