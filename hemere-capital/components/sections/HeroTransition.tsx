"use client";

import React from "react";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import { ShieldCheck, Target, Users } from "lucide-react";
import { motion } from "framer-motion";

export function HeroTransition() {
    return (
        <section className="py-20 md:py-28 bg-white text-brand-blue-deep px-4 md:px-8 lg:px-page overflow-hidden">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

                {/* Colonne Gauche : Le Message Manifeste */}
                <div className="lg:col-span-7 space-y-6">
                    <FadeIn direction="up" delay={0.1}>
                        <span className="text-xs md:text-sm font-bold tracking-widest text-black uppercase block">
                            Notre Philosophie
                        </span>
                    </FadeIn>

                    <FadeIn direction="up" delay={0.2}>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium leading-relaxed md:leading-snug text-black">
                            {"Parce que votre patrimoine est ".split(" ").map((word, i) => (
                                <motion.span
                                    key={i}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: false, margin: "-100px" }}
                                    transition={{ duration: 0.25, delay: i * 0.15 }}
                                    className="inline-block mr-2"
                                >
                                    {word}
                                </motion.span>
                            ))}
                            <span className="text-black font-semibold inline-block">
                                {"l'histoire d'une vie".split(" ").map((word, i) => (
                                    <motion.span
                                        key={i}
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        viewport={{ once: false, margin: "-100px" }}
                                        transition={{ duration: 0.25, delay: 0.75 + (i * 0.15) }}
                                        className="inline-block mr-2"
                                    >
                                        {word}
                                    </motion.span>
                                ))}
                            </span>
                            {", il mérite une attention qui dépasse la gestion technique.".split(" ").map((word, i) => (
                                <motion.span
                                    key={i}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: false, margin: "-100px" }}
                                    transition={{ duration: 0.25, delay: 1.2 + (i * 0.15) }}
                                    className="inline-block mr-2"
                                >
                                    {word}
                                </motion.span>
                            ))}
                        </h2>
                    </FadeIn>

                    <FadeIn direction="up" delay={0.3}>
                        <p className="text-base sm:text-lg text-black leading-relaxed font-light max-w-2xl">
                            Chez HEMERE CAPITAL, nous lions agilité indépendante et rigueur des standards financiers. Découvrez une relation où la proximité humaine devient le levier de votre performance.
                        </p>
                    </FadeIn>

                </div>

                {/* Colonne Droite : L'illustration Patrimoniale */}
                <div className="lg:col-span-5 relative h-[400px] sm:h-[500px] lg:h-[550px] w-full">
                    <FadeIn direction="left" delay={0.3} className="w-full h-full">
                        {/* Ombre discrète et bordure fine haut de gamme */}
                        <div className="w-full h-full relative overflow-hidden rounded-2xl shadow-xl border-none">
                            <video
                                src="/philo2.mp4"
                                className="absolute inset-0 w-full h-full object-contain object-right-top"
                                autoPlay
                                loop
                                muted
                                playsInline
                            />
                        </div>
                    </FadeIn>
                </div>

            </div>
        </section>
    );
}