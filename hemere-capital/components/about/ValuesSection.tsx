"use client";

import React from "react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Handshake, Layers, Zap } from "lucide-react";

export function ValuesSection() {
  const values = [
    {
      icon: <Handshake className="w-8 h-8 text-brand-yellow" />,
      title: "Confiance",
      description: "Nous plaçons l'éthique et la transparence au cœur de notre métier. Chaque décision est expliquée, justifiée et strictement orientée vers votre intérêt, en totale indépendance."
    },
    {
      icon: <Layers className="w-8 h-8 text-brand-yellow" />,
      title: "Sur-mesure",
      description: "Votre situation est unique, notre approche l'est aussi. Nous construisons avec vous un dispositif personnalisé, sans produits imposés, pour répondre précisément à vos projets de vie."
    },
    {
      icon: <Zap className="w-8 h-8 text-brand-yellow" />,
      title: "Réactivité",
      description: "Les marchés évoluent, vos priorités aussi. Nous assurons un suivi continu et révisons régulièrement votre stratégie pour qu'elle reste performante, sécurisée et parfaitement adaptée."
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-brand-blue-deep text-white px-4 md:px-8 lg:px-page text-center">
      <div className="max-w-6xl mx-auto">
        
        <FadeIn direction="up" delay={0.1} className="mb-16">
          <span className="text-xs md:text-sm font-bold tracking-widest text-brand-yellow uppercase block mb-4">
            Nos Fondations
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
            Des valeurs ancrées au cœur de notre gestion
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
          {values.map((value, index) => (
            <FadeIn key={index} direction="up" delay={0.2 + index * 0.1}>
              <div className="flex flex-col items-start space-y-4 md:p-4 rounded-xl bg-white/90 border border-white/20 h-full">
                <div className="mb-2 p-3 bg-white/5 rounded-xl border border-white/10">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold tracking-tight text-brand-blue-deep">
                  {value.title}
                </h3>
                <p className="text-sm sm:text-base text-brand-blue-deep/70 font-light leading-relaxed">
                  {value.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}