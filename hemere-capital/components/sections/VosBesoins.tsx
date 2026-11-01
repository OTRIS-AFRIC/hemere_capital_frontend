"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { ArrowRight } from "lucide-react";

interface ServiceItem {
  title: string;
  slug: string;
}

const services: ServiceItem[] = [
  { title: "Votre Patrimoine", slug: "votre-patrimoine" },
  { title: "Votre Fiscalité", slug: "votre-fiscalite" },
  { title: "Revenus Complémentaires", slug: "revenus-complementaires" },
  { title: "Votre Famille", slug: "votre-famille" },
  { title: "Votre Retraite", slug: "votre-retraite" },
  { title: "Vos Projets", slug: "vos-projets" },
  { title: "Transmission", slug: "transmission" },
];

export function VosBesoins() {
  return (
    <section className="py-12 md:py-20 bg-white text-brand-blue-deep px-4 md:px-8 lg:px-page overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Conteneur Flex aligné au centre verticalement (items-center) */}
        <div className="relative flex flex-col lg:flex-row items-center justify-start w-full">
          
          {/* 1. Image (Gauche) - Centrée verticalement et chevauchant la carte à droite */}
          <div className="w-full lg:w-[46%] h-[320px] sm:h-[420px] md:h-[480px] relative z-20 shrink-0">
            <FadeIn className="w-full h-full" direction="right">
              <div className="w-full h-full relative overflow-hidden shadow-2xl">
                <Image
                  src="/Photo9 .JPG"
                  alt="Vos Besoins - HEMERE CAPITAL"
                  fill
                  priority
                  className="object-cover object-center"
                />
              </div>
            </FadeIn>
          </div>

          {/* 2. Bloc Beige/Gris (Droite) - S'étend et intègre le chevauchement (lg:-ml-[8%]) */}
          <div className="w-full lg:w-[62%] bg-[#E8E2DC]/60 backdrop-blur-sm relative z-10 
                          -mt-10 lg:mt-0 lg:-ml-[8%] 
                          p-8 sm:p-12 md:p-14 lg:pl-[12%] lg:pr-12 
                          flex flex-col justify-between my-auto">
            
            <div className="space-y-5">
              {/* Surtitre & Titre principal */}
              <FadeIn direction="up">
                <div className="space-y-3">
                  <h2 className="text-xs md:text-sm font-serif font-bold tracking-widest text-brand-blue-deep uppercase">
                    VOS BESOINS
                  </h2>

                  {/* Ligne de séparation dorée */}
                  <div 
                    className="w-12 h-[2px]" 
                    style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
                  />

                  <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-brand-blue-deep leading-snug font-normal pt-2">
                    Structurer, optimiser et transmettre son patrimoine
                  </h3>
                </div>
              </FadeIn>

              {/* Texte explicatif */}
              <FadeIn direction="up" delay={0.1}>
                <p className="text-xs sm:text-sm md:text-base text-brand-blue-deep/80 font-light leading-relaxed max-w-xl">
                  Chez HEMERE CAPITAL, nous mobilisons des compétences pluridisciplinaires pour répondre de manière personnalisée et indépendante aux enjeux et besoins patrimoniaux de chaque client.
                </p>
              </FadeIn>

              {/* Liste des 7 services sous forme de liens avec flèches → */}
              <FadeIn direction="up" delay={0.2}>
                <ul className="space-y-2 pt-2">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 text-xs sm:text-sm md:text-base font-medium text-brand-blue-deep hover:text-brand-blue-muted hover:underline transition-colors group"
                      >
                        <span className="text-brand-blue-deep group-hover:translate-x-0.5 transition-transform">
                          →
                        </span>
                        <span>{service.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </FadeIn>
            </div>

            {/* Bouton d'action en bas à droite */}
            <FadeIn direction="up" delay={0.3} className="pt-8 flex justify-end">
              <Link
                href="/contact"
                className="inline-flex flex-col items-end gap-2 group text-right"
              >
                <span className="text-[10px] sm:text-xs font-serif tracking-widest text-brand-blue-deep uppercase font-bold group-hover:text-brand-blue-muted transition-colors">
                  PRENDRE CONTACT<br />AVEC UN CONSEILLER
                </span>
                <div className="w-10 h-10 rounded-full border border-brand-blue-deep/40 flex items-center justify-center group-hover:border-brand-blue-deep group-hover:bg-brand-blue-deep group-hover:text-white transition-all duration-300">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            </FadeIn>

          </div>

        </div>
      </div>
    </section>
  );
}