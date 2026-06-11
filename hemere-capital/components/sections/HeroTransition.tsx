"use client";

import React from "react";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import { ShieldCheck, Target, Users } from "lucide-react";

export function HeroTransition() {
    return (
        <section className="py-20 md:py-28 bg-white text-brand-blue-deep px-4 md:px-8 lg:px-page overflow-hidden">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

                {/* Colonne Gauche : Le Message Manifeste */}
                <div className="lg:col-span-7 space-y-6">
                    <FadeIn direction="up" delay={0.1}>
                        <span className="text-xs md:text-sm font-bold tracking-widest text-brand-blue-deep/60 uppercase block">
                            Notre Philosophie
                        </span>
                    </FadeIn>

                    <FadeIn direction="up" delay={0.2}>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium leading-relaxed md:leading-snug text-brand-blue-deep/90">
                            Parce que votre patrimoine est <span className="text-brand-blue-deep font-semibold">l'histoire d'une vie</span>, il mérite une attention qui dépasse la gestion technique.
                        </h2>
                    </FadeIn>

                    <FadeIn direction="up" delay={0.3}>
                        <p className="text-base sm:text-lg text-brand-blue-deep/70 leading-relaxed font-light max-w-2xl">
                            Chez HEMERE CAPITAL, nous lions agilité indépendante et rigueur des standards financiers. Découvrez une relation où la proximité humaine devient le levier de votre performance.
                        </p>
                    </FadeIn>

                </div>

                {/* Colonne Droite : L'illustration Patrimoniale */}
                <div className="lg:col-span-5 relative h-[400px] sm:h-[500px] lg:h-[550px] w-full">
                    <FadeIn direction="left" delay={0.3} className="w-full h-full">
                        {/* Ombre discrète et bordure fine haut de gamme */}
                        <div className="w-full h-full relative overflow-hidden rounded-2xl shadow-xl border border-brand-blue-deep/5">
                            <Image
                                src="/1123.jpg"
                                alt="Architecture et rigueur financière - HEMERE CAPITAL"
                                fill
                                className="object-cover object-right-top"
                                sizes="(max-w: 1024px) 100vw, 40vw"
                                priority
                            />
                        </div>
                    </FadeIn>
                </div>

            </div>
        </section>
    );
}