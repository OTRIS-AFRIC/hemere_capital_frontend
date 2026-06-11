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
        <div className="relative z-10 lg:pr-8 text-center lg:text-center">

          <FadeIn direction="up" delay={0.2}>
            <h1 className="text-4xl sm:text-5xl lg:text-[4.5rem] font-bold leading-[1.1] sm:leading-[1.05] mb-6 sm:mb-8 text-white tracking-tight">
              L’expertise patrimoniale <br className="hidden sm:block" />
              <span className="text-brand-yellow font-accent italic font-normal">au service de vos ambitions</span>
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={0.3}>
            <p className="text-base sm:text-lg text-white/70 mb-8 sm:mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed font-light">
              Inspiré par la clarté et guidé par l’expertise, notre cabinet transforme la complexité patrimoniale en solutions structurées et lumineuses.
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

          <div className="absolute top-1/2 left-0 w-full h-32 bg-brand-yellow/5 -rotate-6 -translate-y-1/2 -z-10" />

          <FadeIn direction="left" delay={0.3} className="relative z-10 w-full h-full max-w-[320px] sm:max-w-none sm:w-[85%] sm:h-[85%] lg:w-[95%] lg:h-[95%]">
            <div
              className="w-full h-full relative"
            >
              <Image
                src="/logohemereclair.jpg"
                alt="HEMERE CAPITAL"
                fill
                className="contain"
                priority
              />
            </div>

          </FadeIn>

        </div>

      </div>
    </section>
  );
}
