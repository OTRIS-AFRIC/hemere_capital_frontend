"use client";

import React from "react";
import { FadeIn } from "@/components/motion/FadeIn";
import { ShieldCheck, UserCheck, TrendingUp } from "lucide-react";

export function IndependenceSection() {
  const advantages = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-blue-deep" />,
      title: "Conseil 100 % objectif",
      description: "Aucune solution imposée. Seules les stratégies les plus pertinentes pour votre profil sont retenues."
    },
    {
      icon: <UserCheck className="w-6 h-6 text-brand-blue-deep" />,
      title: "Accompagnement sur mesure & confidentiel",
      description: "Vos objectifs, votre capacité d’investissement et votre contexte de vie dictent chaque décision."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-brand-blue-deep" />,
      title: "Suivi continu & vision long terme",
      description: "Votre patrimoine évolue, nous aussi. Nous ajustons votre stratégie tout au long de l'année pour qu'elle reste parfaitement alignée avec vos projets."
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-brand-gray-light text-brand-blue-deep px-4 md:px-8 lg:px-page">
      <div className="max-w-5xl mx-auto">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn direction="up" delay={0.1}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-6">
              L’indépendance, notre engagement premier
            </h2>
            <p className="text-base sm:text-lg text-brand-blue-deep/70 font-light leading-relaxed">
              Chez Hemere Capital, aucun lien capitalistique ou commercial ne nous rattache à aucun établissement financier ou immobilier. Cette liberté totale se traduit par trois avantages concrets :
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {advantages.map((item, index) => (
            <FadeIn key={index} direction="up" delay={0.2 + index * 0.1}>
              <div className="bg-brand-blue-deep p-8 rounded-2xl shadow-sm border border-brand-blue-deep/5 flex flex-col h-full hover:shadow-md transition-shadow">
                <div className="p-3 bg-brand-yellow rounded-xl w-fit mb-6">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold mb-3 text-white">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-white/60 font-light leading-relaxed mt-auto">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}