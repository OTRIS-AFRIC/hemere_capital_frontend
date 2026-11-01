"use client";

import React from "react";
import { motion } from "framer-motion";
import { Scale, Umbrella, Home, Gift, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { FadeIn } from "@/components/motion/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/motion/StaggerContainer";

const expertiseList = [
  {
    title: "Ingénierie Fiscale",
    description: "Optimisez votre fiscalité (IR, IFI) grâce à des stratégies structurantes et pérennes.",
    icon: Scale,
    color: "bg-blue-500/10",
    textColor: "text-blue-600",
  },
  {
    title: "Préparation Retraite",
    description: "Anticipez la baisse de vos revenus et sécurisez votre futur niveau de vie.",
    icon: Umbrella,
    color: "bg-orange-500/10",
    textColor: "text-orange-600",
  },
  {
    title: "Investissement Immobilier",
    description: "Accédez à une sélection rigoureuse de biens (LMNP, Pinel, Déficit Foncier).",
    icon: Home,
    color: "bg-green-500/10",
    textColor: "text-green-600",
  },
  {
    title: "Transmission & Succession",
    description: "Organisez le transfert de votre patrimoine à vos proches dans les meilleures conditions.",
    icon: Gift,
    color: "bg-purple-500/10",
    textColor: "text-purple-600",
  },
];

export function Expertise() {
  return (
    <section id="services" className="py-24 bg-brand-blue-deep/[0.02] px-page">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <FadeIn direction="up">
            <h2 className="text-sm font-bold uppercase tracking-widest text-brand-yellow mb-4">
              Notre Expertise
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.1}>
            <h3 className="text-4xl lg:text-5xl font-bold text-brand-blue-deep dark:text-white mb-6">
              Un accompagnement <span className="font-accent italic font-normal">Global</span>
            </h3>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="text-brand-blue-muted dark:text-white/60 max-w-2xl mx-auto text-lg">
              Parce que chaque situation est unique, nous élaborons des stratégies patrimoniales 
              sur mesure intégrant tous les aspects de votre vie.
            </p>
          </FadeIn>
        </div>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertiseList.map((item, index) => (
            <StaggerItem key={index}>
              <Card className="h-full p-8 border border-white/10 dark:bg-brand-blue-deep/40 backdrop-blur-sm hover:border-brand-yellow/30 transition-all duration-500 group">
                <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                  <item.icon className={`w-7 h-7 ${item.textColor} dark:text-brand-yellow`} />
                </div>
                <h4 className="text-xl font-bold mb-4 text-brand-blue-deep dark:text-white group-hover:text-brand-yellow transition-colors">
                  {item.title}
                </h4>
                <p className="text-brand-blue-muted dark:text-white/60 leading-relaxed mb-6">
                  {item.description}
                </p>
                <ul className="space-y-3">
                  {[1, 2].map((i) => (
                    <li key={i} className="flex items-center text-sm text-brand-blue-deep/70 dark:text-white/40">
                      <CheckCircle2 className="w-4 h-4 mr-2 text-brand-yellow" />
                      Conseil personnalisé
                    </li>
                  ))}
                </ul>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
