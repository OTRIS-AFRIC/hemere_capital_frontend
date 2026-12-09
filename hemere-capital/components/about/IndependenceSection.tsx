"use client";

import React from "react";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import { ShieldCheck, UserCheck, TrendingUp } from "lucide-react";

export function IndependenceSection() {
  const advantages = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#f1ca73]" />,
      title: "Conseil 100 % objectif",
      description: "Aucune solution imposée. Seules les stratégies les plus pertinentes pour votre profil sont retenues."
    },
    {
      icon: <UserCheck className="w-6 h-6 text-[#f1ca73]" />,
      title: "Accompagnement sur-mesure",
      description: "Vos objectifs, votre capacité d’investissement et votre contexte de vie dictent chaque décision."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-[#f1ca73]" />,
      title: "Suivi continu & vision long terme",
      description: "Votre patrimoine évolue, nous aussi. Nous ajustons votre stratégie tout au long de l'année."
    }
  ];

  return (
    <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 md:px-8 lg:px-page">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16">
        <div className="lg:col-span-6 space-y-6">
          <FadeIn direction="up">
            <h2 className="text-xs font-serif font-bold tracking-widest text-brand-blue-deep uppercase">
              NOTRE ENGAGEMENT PREMIER
            </h2>
            <div className="w-12 h-[2px] my-3" style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }} />
            <h3 className="text-2xl sm:text-3xl font-serif font-semibold uppercase tracking-tight text-brand-blue-deep">
              Une liberté totale d&apos;action et de conseil
            </h3>
            <p className="text-sm sm:text-base text-gray-700 font-light leading-relaxed pt-2">
              Chez Héméré Capital, aucun lien capitalistique ou commercial ne nous rattache à un établissement financier ou immobilier. Cette indépendance structurelle garantit un positionnement intègre et tourné exclusivement vers vos intérêts.
            </p>
          </FadeIn>
        </div>
        <div className="lg:col-span-6 h-[300px] relative overflow-hidden shadow-xl">
          <Image
            src="/besoin.jpg"
            alt="Indépendance Héméré Capital"
            fill
            className="object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {advantages.map((item, index) => (
          <FadeIn key={index} direction="up" delay={0.1 * index}>
            <div 
              className="p-8 text-white h-full flex flex-col justify-between shadow-md"
              style={{ backgroundColor: "var(--brand-blue-deep, #313E45)" }}
            >
              <div className="space-y-4">
                <div className="p-2.5 bg-white/10 w-fit">
                  {item.icon}
                </div>
                <h4 className="text-lg font-serif font-semibold uppercase tracking-wide">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}