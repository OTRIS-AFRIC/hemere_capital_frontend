"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { ArrowRight } from "lucide-react";

export function Contact() {
  return (
    <section id="contact-cta" className="py-24 lg:py-32 bg-[#FAFAFA] border-t border-brand-blue-deep/5 px-page relative overflow-hidden">
      
      {/* Lettre d'arrière-plan texturée élégante en mode clair */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none flex items-center justify-center select-none">
        <span className="text-[40vw] font-bold text-brand-blue-deep">H</span>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Bloc Texte & Accroche Éditoriale */}
          <div className="lg:col-span-8 space-y-4 text-left">
            <FadeIn direction="up" delay={0.1}>
              <span className="text-brand-yellow font-bold tracking-[0.3em] uppercase text-[10px] block">
                 Consultation & Étude 
              </span>
            </FadeIn>
            
            <FadeIn direction="up" delay={0.2}>
              <h2 className="text-3xl md:text-5xl font-serif text-black font-normal leading-tight">
                Prêt à structurer votre <br className="hidden sm:inline" />
                <span className="font-bold font-sans uppercase tracking-tight">Patrimoine ?</span>
              </h2>
            </FadeIn>
            
            <FadeIn direction="up" delay={0.3}>
              <p className="text-sm md:text-base text-black font-light max-w-xl leading-relaxed">
                Nos conseillers se tiennent à votre entière disposition pour analyser votre situation et concevoir une stratégie financière ou immobilière entièrement sur-mesure.
              </p>
            </FadeIn>
          </div>

          {/* Bloc Bouton d'Action à Droite */}
          <div className="lg:col-span-4 flex lg:justify-end items-center">
            <FadeIn direction="up" delay={0.4} className="w-full sm:w-auto">
              <Link
                href="/contact"
                className="inline-flex w-full sm:w-auto items-center justify-center h-16 px-10 bg-brand-yellow text-black hover:bg-brand-yellow hover:text-brand-blue-deep transition-all duration-500 rounded-xl font-bold uppercase tracking-widest text-[11px] group shadow-md"
              >
                Prendre rendez-vous
                <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </FadeIn>
          </div>

        </div>

        {/* Note de confidentialité en bas */}
        <div className="mt-16 pt-8 border-t border-brand-blue-deep/5 text-center lg:text-left">
          <p className="text-[9px] text-black uppercase tracking-[0.3em] font-light">
            Héméré Capital - Premier entretien confidentiel et sans engagement
          </p>
        </div>
      </div>
    </section>
  );
}