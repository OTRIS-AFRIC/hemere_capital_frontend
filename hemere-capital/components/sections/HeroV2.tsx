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
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">

        {/* Left Content */}
        <div className="relative z-10 lg:pr-8 text-center lg:text-left">

          <FadeIn direction="up" delay={0.2}>
            <h1 className="text-4xl sm:text-5xl lg:text-[4.5rem] font-bold leading-[1.1] sm:leading-[1.05] mb-6 sm:mb-8 text-white tracking-tight">
              Créateur de <br className="hidden sm:block" />
              <span className="text-brand-yellow font-accent italic font-normal">Patrimoine</span>
              <br className="hidden sm:block" />
              Expertise & Conseil.
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={0.3}>
            <p className="text-base sm:text-lg text-white/70 mb-8 sm:mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed font-light">
              Notre équipe d'experts en gestion est là pour vous guider dans la construction et la sécurisation de votre avenir. Avec un engagement profond pour votre réussite financière.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.4} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 mt-6">
            <Button size="lg" className="w-full sm:w-auto bg-brand-yellow hover:bg-brand-yellow-dark text-brand-blue-deep font-bold px-8 py-7 text-lg rounded-xl shadow-lg transition-all active:scale-95">
              Prendre rendez-vous
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto border border-white/20 text-white hover:bg-white/5 font-medium px-8 py-7 text-lg rounded-xl transition-all bg-transparent">
              Découvrir l'approche
            </Button>
          </FadeIn>

        </div>

        {/* Right Content */}
        <div className="relative mt-8 sm:mt-12 lg:mt-0 lg:ml-12 h-[350px] sm:h-[450px] lg:h-[550px] flex items-center justify-center">

          {/* Subtle Background Band */}
          <div className="absolute top-1/2 left-0 w-full h-32 bg-brand-yellow/5 -rotate-6 -translate-y-1/2 -z-10" />

          {/* Organic Diamond/Polygon Mask */}
          <FadeIn direction="left" delay={0.3} className="relative z-10 w-full h-full max-w-[320px] sm:max-w-none sm:w-[85%] sm:h-[85%] lg:w-[95%] lg:h-[95%]">
            <div
              className="w-full h-full relative"
              style={{
                clipPath: "polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)"
              }}
            >
              <Image
                src="/hemeres.jpg"
                alt="Expertise Héméré"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Outline decorative frame behind the image */}
            <div
              className="absolute inset-0 border border-brand-yellow/30 -z-10"
              style={{
                clipPath: "polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)",
                transform: "translate(15px, 15px) scale(1.02)"
              }}
            />
          </FadeIn>

          {/* Testimonial Widget */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="absolute bottom-4 sm:bottom-10 -left-2 sm:-left-12 lg:-left-20 bg-white/5 backdrop-blur-xl p-4 sm:p-6 rounded-2xl shadow-2xl z-20 max-w-[200px] sm:max-w-xs border border-white/10"
          >
            <div className="flex text-brand-yellow mb-2 sm:mb-3">
              {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <p className="text-[11px] sm:text-sm font-medium text-white/90 mb-3 sm:mb-4 italic leading-relaxed">
              "La réussite n'est pas le fruit du hasard. C'est le résultat d'une stratégie sur mesure."
            </p>
            <div className="flex items-center space-x-2">
              <span className="text-[11px] sm:text-sm font-bold text-white">HEMERE Capital</span>
              <span className="text-[9px] sm:text-xs text-white/50">@Expert</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
