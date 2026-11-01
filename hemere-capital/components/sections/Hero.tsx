"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play, Star, Shield, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/motion/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/motion/StaggerContainer";
import { CountUp } from "@/components/motion/CountUp";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden px-page">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-brand-yellow/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-brand-blue-light/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div className="relative z-10">
          <FadeIn direction="none" delay={0.1}>
            <Badge className="bg-brand-yellow/20 text-brand-blue-deep border-brand-yellow/30 px-4 py-1.5 rounded-full mb-6 text-sm font-medium">
              Votre avenir financier commence ici
            </Badge>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-6 text-brand-blue-deep dark:text-white">
              Créateur de <br />
              <span className="text-brand-yellow font-accent italic font-normal">Patrimoine</span> sur mesure
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={0.3}>
            <p className="text-xl text-brand-blue-muted dark:text-white/60 mb-10 max-w-lg leading-relaxed">
              Nous accompagnons les familles et les entrepreneurs dans la structuration, l'optimisation et la transmission de leurs actifs.
            </p>
          </FadeIn>

          <StaggerContainer className="flex flex-wrap gap-4 mb-12">
            <StaggerItem>
              <Button size="lg" className="bg-brand-blue-deep hover:bg-brand-blue-main text-white dark:bg-brand-yellow dark:text-brand-blue-deep dark:hover:bg-brand-yellow-dark px-8 py-7 text-lg rounded-xl shadow-xl shadow-brand-blue-deep/10 transition-all hover:-translate-y-1">
                Prendre rendez-vous
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </StaggerItem>
            <StaggerItem>
              <Button size="lg" variant="outline" className="border-2 border-brand-blue-deep/10 dark:border-white/10 px-8 py-7 text-lg rounded-xl transition-all hover:bg-brand-blue-deep/5 dark:hover:bg-white/5">
                <Play className="mr-2 w-5 h-5 fill-brand-blue-deep text-brand-blue-deep dark:fill-white dark:text-white" />
                Découvrir l'approche
              </Button>
            </StaggerItem>
          </StaggerContainer>

          {/* Social Proof / Stats */}
          <StaggerContainer className="grid grid-cols-3 gap-8 pt-8 border-t border-brand-blue-light/10">
            <StaggerItem>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-brand-blue-deep dark:text-white">
                  <CountUp end={15} suffix="+" />
                </span>
                <span className="text-sm text-brand-blue-muted">Ans d'Expertise</span>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-brand-blue-deep dark:text-white">
                  <CountUp end={250} suffix="M€" />
                </span>
                <span className="text-sm text-brand-blue-muted">Actifs Conseillés</span>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-brand-blue-deep dark:text-white">
                  <CountUp end={500} suffix="+" />
                </span>
                <span className="text-sm text-brand-blue-muted">Familles Accompagnées</span>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>

        {/* Right Visuals (Inspiration Layout) */}
        <div className="relative flex justify-center items-center lg:justify-end">
          <FadeIn direction="none" delay={0.5} className="relative w-full max-w-[500px] aspect-square">
            {/* Main Image with rounded container */}
            <div className="relative w-full h-full rounded-[40px] overflow-hidden shadow-2xl border-[12px] border-white dark:border-brand-blue-main/20 rotate-3 z-10">
              <Image
                src="/hemeres.jpg"
                alt="Expertise Héméré Capital"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Decorative Card 1: Expertise */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="absolute -top-10 -right-10 bg-white dark:bg-brand-blue-deep p-6 rounded-3xl shadow-2xl z-20 border border-brand-blue-light/10 max-w-[200px]"
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="p-2 bg-brand-yellow/20 rounded-lg">
                  <Shield className="w-5 h-5 text-brand-blue-deep dark:text-brand-yellow" />
                </div>
                <span className="font-semibold text-sm">Sécurité</span>
              </div>
              <p className="text-xs text-brand-blue-muted leading-relaxed">
                Protection et pérennité de votre patrimoine familial.
              </p>
            </motion.div>

            {/* Decorative Card 2: Performance */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute -bottom-6 -left-10 bg-white dark:bg-brand-blue-deep p-6 rounded-3xl shadow-2xl z-20 border border-brand-blue-light/10"
            >
              <div className="flex items-center space-x-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-brand-blue-deep bg-brand-blue-light/20 flex items-center justify-center text-[10px] font-bold">
                      {i === 3 ? "+500" : <User className="w-4 h-4" />}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex text-brand-yellow">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                  </div>
                  <span className="text-[10px] font-medium text-brand-blue-muted uppercase tracking-wider">Satisfaction Client</span>
                </div>
              </div>
            </motion.div>

            {/* Accent Elements */}
            <div className="absolute top-1/2 -translate-y-1/2 -right-20 w-40 h-40 border-2 border-brand-yellow/20 rounded-full -z-0" />
            <div className="absolute top-1/4 -left-20 w-24 h-24 bg-brand-blue-sky/10 rounded-full blur-xl -z-0" />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function User({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
