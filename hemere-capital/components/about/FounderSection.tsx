"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { Phone, ArrowRight } from "lucide-react";

export function FounderSection() {
  return (
    <section className="py-16 md:py-24 bg-white px-4 md:px-8 lg:px-page">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Colonne Gauche : Photo du Fondateur */}
        <div className="lg:col-span-5 relative w-full aspect-[4/5] max-w-md mx-auto overflow-hidden shadow-xl">
          <FadeIn direction="up" className="w-full h-full relative">
            <Image
              src="/Photo3 .JPG"
              alt="Emmanuel SALÉ - Directeur Général & Fondateur d'Héméré Capital"
              fill
              priority
              className="object-cover object-center"
              sizes="(max-w: 1024px) 100vw, 35vw"
            />
          </FadeIn>
        </div>

        {/* Colonne Droite : Présentation & Carte de Contact */}
        <div className="lg:col-span-7 space-y-6">
          <FadeIn direction="up">
            <span className="text-xs font-serif font-bold tracking-widest text-brand-blue-deep uppercase block mb-1">
              DIRECTION & FONDATION
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-semibold uppercase text-brand-blue-deep">
              Emmanuel SALÉ
            </h2>
            <span className="text-xs font-serif uppercase tracking-widest text-[#BF4F30] font-semibold block mb-4">
              Directeur Général & Fondateur
            </span>

            <div className="w-12 h-[2px] my-3" style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }} />

            <blockquote className="border-l-2 border-brand-blue-deep pl-4 my-6 font-serif italic text-base text-gray-700">
              « Le plus difficile, c&apos;est de décider d&apos;agir. Le reste ne tient qu&apos;à la persévérance. »
            </blockquote>

            <div className="space-y-4 text-sm sm:text-base text-gray-700 font-light leading-relaxed mb-8">
              <p>
                Passionné de gestion de patrimoine et de finances, Emmanuel Salé guide ses clients avec rigueur, exigence et transparence.
              </p>
              <p>
                Certifié et accrédité (CIF, IAS, IOBSP, Carte T), il met un point d&apos;honneur à ce que chaque accompagnement repose sur des bases juridiques et fiscales irréprochables.
              </p>
            </div>
          </FadeIn>

          {/* Bloc de contact direct du fondateur */}
          <div className="bg-[#313E45] text-white p-6 sm:p-8 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/10 rounded-full text-[#f1ca73] shrink-0">
                <Phone size={20} strokeWidth={1.5} />
              </div>
              <div>
                <span className="text-[10px] font-serif uppercase tracking-widest text-gray-400 block mb-1">
                  Ligne Directe
                </span>
                <span className="text-lg font-mono font-bold text-white tracking-tight">
                  06 26 70 18 82
                </span>
              </div>
            </div>

            <Link 
              href="/contact"
              className="w-full sm:w-auto bg-[#f1ca73] hover:bg-white text-brand-blue-deep text-xs font-serif font-semibold uppercase tracking-widest py-3 px-6 transition-colors flex items-center justify-center gap-2 shadow-sm shrink-0"
            >
              <span>Prendre RDV</span>
              <ArrowRight size={14} />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}