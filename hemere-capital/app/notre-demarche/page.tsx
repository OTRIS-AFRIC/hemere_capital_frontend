"use client";

import React from "react";
import { PageTransition } from "@/components/motion/PageTransition";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/motion/FadeIn";
import { ProcessTimeline } from "@/components/process/ProcessTimeline";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotreDemarche() {
    return (
        <PageTransition>
            <Navbar />
            <main className="min-h-screen bg-brand-blue-deep text-white pt-32 pb-20 md:pt-50 md:pb-32 overflow-hidden relative">
                {/* Arrière-plan subtil inspiré de l'effet lumineux de image_962701.jpg */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-yellow/5 blur-[150px] pointer-events-none rounded-full" />

                <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-page relative z-10">

                    {/* En-tête de la page */}
                    <div className="text-center max-w-3xl mx-auto mb-20 md:mb-28">
                        <FadeIn direction="up" delay={0.3}>
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                                Notre Démarche <br />
                                <span className="text-brand-yellow font-accent italic font-normal">Un accompagnement structuré</span>
                            </h1>
                        </FadeIn>
                        <FadeIn direction="up" delay={0.4}>
                            <p className="text-base sm:text-lg text-white/60 font-light leading-relaxed mt-6">
                                Parce qu'une stratégie financière performante repose sur la rigueur, nous suivons un processus transparent et rigoureux pour donner vie à vos ambitions.
                            </p>
                        </FadeIn>
                    </div>

                    {/* Le schéma interactif de la frise chronologique */}
                    <ProcessTimeline />

                    {/* Appel à l'action final discret pour clore la démarche */}
                    <FadeIn direction="up" delay={0.6} className="mt-20 md:mt-28 text-center">
                        <Link href="/contact">
                            <Button size="lg" className="bg-brand-yellow hover:bg-brand-yellow-dark text-brand-blue-deep font-bold px-8 py-6 rounded-xl shadow-lg transition-all active:scale-95">
                                Initier la première étape
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                        </Link>
                    </FadeIn>

                </div>
            </main>
            <Footer />
        </PageTransition>
    );
}