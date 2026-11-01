"use client";

import React from "react";
import {
  Landmark,
  Gift,
  LineChart,
  ShieldCheck,
  HeartHandshake,
  Building2,
  BadgePercent
} from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/motion/StaggerContainer";
import { Card } from "@/components/ui/card";

const services = [
  {
    id: "01",
    title: "Optimisation fiscale",
    description: "Allez-vous payer toujours plus d’impôts ? Quelles sont les conséquences sur votre budget ? Comment utiliser l’impôt au service du développement de votre patrimoine ? Autant de questions auxquelles nous pouvons réfléchir ensemble au regard de votre situation globale.",
    icon: Landmark,
  },
  {
    id: "02",
    title: "Transmission du patrimoine",
    description: "Nombreux sont ceux qui n'y songent pas du tout. Ils pensent que cela ne les concerne tout simplement pas,... dans l’immédiat. Toutefois, cela fait partie de la vie et il est préférable de s’y préparer pour ne plus y penser.",
    icon: Gift,
  },
  {
    id: "03",
    title: "Placements financiers",
    description: "Les marchés financiers évoluent en permanence et l’épargne non investie s’érode avec le temps. Comment donner du sens à son épargne sans la soumettre à des risques excessifs ? Comment rechercher de la performance tout en conservant une vision de long terme ? Des solutions accessibles et adaptées existent. Explorons-les ensemble.",
    icon: LineChart,
  },
  {
    id: "04",
    title: "Assurances IARD",
    description: "Que vous soyez particulier ou professionnel, vos biens nécessitent une protection optimale contre les risques quotidiens. Bénéficiez des meilleures conditions et d'offres personnalisées pour couvrir ces riques Incendie, Accidents et Divers.",
    icon: ShieldCheck,
  },
  {
    id: "05",
    title: "Prévoyance & Retraite",
    description: "Le niveau des pensions de retraite est bien en dessous de vos revenus. Comment préparer efficacement et sécuriser votre niveau de vie à la retraite ? Comment protéger vos proches en cas de coup dur ? Des solutions simples existent. Découvrons-les ensemble.",
    icon: HeartHandshake,
  },
  {
    id: "06",
    title: "Placements immobiliers",
    description: "Etes-vous plutôt Déficit Foncier ou loi Malraux ? Et si au final le statut LMNP vous convenait le mieux ? Derrière ces mots, il y a des mécanismes puissants vous permettant de vous constituer un patrimoine immobilier solide.",
    icon: Building2,
  },
  {
    id: "07",
    title: "Financements et courtage",
    description: "Achat de votre résidence principale, ou secondaire, financement d'un investissement ou réduction de vos mensualités ? Le courtage de prêt vous permet d'obtenir à la fois la meilleure mensualité et des conditions avantageuse d'assurance.",
    icon: BadgePercent,
  }
];

export function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32 bg-brand-blue-deep/[0.02] dark:bg-brand-blue-deep/10">
      <div className="max-w-7xl mx-auto px-page">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">

          {/* Left Column (Sticky Intro) */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <FadeIn>
              <div className="inline-flex items-center space-x-2 mb-6">
                <div className="w-8 h-[2px] bg-brand-yellow" />
                <span className="text-sm font-bold tracking-widest text-brand-blue-deep dark:text-white uppercase">
                  Nos Services
                </span>
              </div>
            </FadeIn>

            <FadeIn>
              <h2 className="text-4xl lg:text-5xl font-bold text-brand-blue-deep dark:text-white mb-6 leading-tight">
                Pour quelles raisons nous <span className="font-accent italic text-brand-yellow font-normal">rencontrer ?</span>
              </h2>
            </FadeIn>

            <FadeIn>
              <h3 className="text-xl font-medium text-brand-blue-deep/80 dark:text-white/90 mb-6">
                Elles sont nombreuses...
              </h3>
            </FadeIn>

            <FadeIn>
              <p className="text-lg text-brand-blue-muted dark:text-white/60 leading-relaxed mb-8">
                Fiscalité, retraite, transmission,... autant de sujets qu'il est indispensable d'aborder au cours de sa vie mais pour lesquels on n'apprend peu, voire pas du tout, au cours de sa scolarité.
                <br /><br />
                <strong className="text-brand-blue-deep dark:text-white font-medium">Pour cette raison, faire appel à un Créateur de Patrimoine va vous faire gagner du temps et de l'argent.</strong>
              </p>
            </FadeIn>
          </div>

          {/* Right Column (Services Grid/List) */}
          <div className="lg:col-span-7">
            <StaggerContainer className="flex flex-col space-y-6">
              {services.map((service, index) => (
                <StaggerItem key={service.id}>
                  <Card className="group relative p-8 lg:p-10 border-0 bg-white dark:bg-brand-blue-deep shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.2)] hover:shadow-xl transition-all duration-500 overflow-hidden rounded-2xl">

                    {/* Decorative hover gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-yellow/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6">

                      {/* Icon & Number */}
                      <div className="flex-shrink-0 flex items-center justify-between md:flex-col md:items-start">
                        <div className="w-14 h-14 bg-brand-blue-deep/[0.04] dark:bg-white/5 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-brand-yellow/10">
                          <service.icon className="w-7 h-7 text-brand-blue-deep dark:text-brand-yellow group-hover:text-brand-yellow transition-colors" />
                        </div>
                        <span className="md:mt-4 text-4xl font-accent italic text-brand-blue-deep/10 dark:text-white/5 font-bold">
                          {service.id}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex-1 pt-1">
                        <h4 className="text-2xl font-bold text-brand-blue-deep dark:text-white mb-4 group-hover:text-brand-yellow transition-colors">
                          {service.title}
                        </h4>
                        <p className="text-lg text-brand-blue-muted dark:text-white/60 leading-relaxed">
                          {service.description}
                        </p>
                      </div>

                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

        </div>
      </div>
    </section>
  );
}
