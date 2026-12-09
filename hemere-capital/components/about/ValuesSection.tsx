"use client";

import React from "react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Handshake, Layers, Zap } from "lucide-react";

export function ValuesSection() {
  const values = [
    {
      icon: <Handshake className="w-6 h-6 text-[#f1ca73]" />,
      title: "Confiance & Intégrité",
      description: "Nous plaçons l'éthique et la transparence au cœur de notre métier. Chaque décision est expliquée, justifiée et strictement orientée vers votre intérêt."
    },
    {
      icon: <Layers className="w-6 h-6 text-[#f1ca73]" />,
      title: "Sur-mesure absolu",
      description: "Votre situation est unique, notre approche l'est aussi. Nous construisons un dispositif personnalisé pour répondre précisément à vos projets de vie."
    },
    {
      icon: <Zap className="w-6 h-6 text-[#f1ca73]" />,
      title: "Réactivité & Suivi",
      description: "Les marchés évoluent, vos priorités aussi. Nous assurons un suivi continu et révisons régulièrement votre stratégie patrimoniale."
    }
  ];

  return (
    <section 
      className="py-16 md:py-24 text-white px-4 md:px-8 lg:px-page"
      style={{ backgroundColor: "var(--brand-blue-deep, #313E45)" }}
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <FadeIn direction="up">
            <h2 className="text-xs font-serif font-bold tracking-widest text-[#f1ca73] uppercase">
              NOS FONDATIONS
            </h2>
            <div className="w-12 h-[2px] bg-[#f1ca73] my-3 mx-auto" />
            <h3 className="text-2xl sm:text-3xl font-serif font-semibold uppercase">
              Des valeurs ancrées au cœur de notre gestion
            </h3>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <FadeIn key={index} direction="up" delay={0.1 * index}>
              <div className="bg-white/5 border border-white/10 p-8 h-full flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <div className="p-3 bg-white/10 w-fit">
                    {value.icon}
                  </div>
                  <h4 className="text-xl font-serif font-semibold text-white">
                    {value.title}
                  </h4>
                  <p className="text-sm text-gray-300 font-light leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}