"use client";

import React from "react";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import { Award, Shield } from "lucide-react";
import {FaLinkedin as Linkedin} from "react-icons/fa";
export function FounderSection() {
  return (
    <section className="py-20 md:py-28 bg-white text-brand-blue-deep px-4 md:px-8 lg:px-page">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
        
        {/* Colonne Gauche : Photo Portrait */}
        <div className="lg:col-span-5 relative w-full max-w-md mx-auto aspect-[4/5] sm:aspect-square lg:aspect-[4/5]">
          <FadeIn direction="right" delay={0.2} className="w-full h-full">
            <div className="absolute -bottom-4 -left-4 w-full h-full bg-brand-yellow/10 rounded-2xl -z-10" />
            <div className="w-full h-full relative overflow-hidden rounded-2xl shadow-xl border border-brand-blue-deep/10">
              <Image
                src="/hemeres.jpg"
                alt="Emmanuel SALÉ - Directeur associé HEMERE CAPITAL"
                fill
                className="object-cover"
                sizes="(max-w: 1024px) 100vw, 35vw"
              />
            </div>
          </FadeIn>
        </div>

        {/* Colonne Droite : Texte & Profil LinkedIn */}
        <div className="lg:col-span-7 space-y-6">
          <FadeIn direction="left" delay={0.3}>
            <div className="flex items-center justify-between border-b border-brand-blue-deep/10 pb-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold">Emmanuel SALÉ</h2>
                <p className="text-brand-yellow font-medium mt-1">Directeur & Fondateur</p>
              </div>
              
              {/* Icône LinkedIn du cabinet */}
              <a 
                href="https://linkedin.com/company/hemere-capital" // Lien vers la page LinkedIn
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-brand-blue-deep text-white rounded-full hover:bg-brand-yellow hover:text-brand-blue-deep transition-all shadow-md active:scale-95"
                title="Suivez HEMERE CAPITAL sur LinkedIn"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.4} className="space-y-4 text-base sm:text-lg text-brand-blue-deep/80 font-light leading-relaxed">
            <p>
              Titulaire des Masters en Droit et Ingénierie en Gestion de Patrimoine, Emmanuel accompagne ses clients depuis 2015. 
            </p>
            <p>
              Son expertise 360° (civile, fiscale, financière) permet de transformer des problématiques complexes en opportunités concrètes.
            </p>
          </FadeIn>

          {/* Badges de qualifications rapides */}
          <FadeIn direction="left" delay={0.5} className="flex flex-wrap gap-4 pt-2">
            <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-brand-blue-deep/5 px-4 py-2.5 rounded-lg text-brand-blue-deep">
              <Award className="w-4 h-4 text-brand-yellow" /> Master Ingénierie Patrimoniale
            </span>
            <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-brand-blue-deep/5 px-4 py-2.5 rounded-lg text-brand-blue-deep">
              <Shield className="w-4 h-4 text-brand-yellow" /> Expertise Civile & Fiscale
            </span>
          </FadeIn>
        </div>

      </div>
    </section>
  );
}