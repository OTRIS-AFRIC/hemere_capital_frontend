"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/motion/PageTransition";
import { FadeIn } from "@/components/motion/FadeIn";
import { ActivitiesAccordions } from "@/components/solutions/ActivitiesAccordions";
import { SolutionsGrid } from "@/components/solutions/SolutionsGrid";

export default function SolutionsPage() {
    return (
        <PageTransition>
            <Navbar />
            <main className="min-h-screen bg-white text-brand-blue-deep pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">

                {/* SECTION 1 : ACCORDÉONS RÉGLEMENTAIRES (Inchangée, indispensable pour la crédibilité) */}
                <section className="max-w-7xl mx-auto px-4 md:px-8 lg:px-page mb-24 md:mb-32">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                        <div className="lg:col-span-5 sticky top-32 space-y-4">
                            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                                Nos Solutions & <br />
                                <span className="text-brand-yellow font-accent italic font-normal">Autorités de Régulation</span>
                            </h1>
                            <p className="text-base sm:text-lg text-brand-blue-deep/80 font-light leading-relaxed">
                                HEMERE CAPITAL accompagne ses clients dans la structuration, la valorisation et la transmission de leur patrimoine grâce à une approche globale, indépendante et rigoureuse.
                            </p>
                            {/* COMPOSANT VIDÉO : Format 16:9 fluide avec coins arrondis premium */}
                            <div className="relative w-full aspect-video rounded-xl overflow-hidden">
                                <video
                                    src="/CBP-Agrements-conformite.mp4"
                                    className="w-full h-full object-contain"
                                    autoPlay={true}
                                    muted
                                    loop
                                >
                                    Votre navigateur ne supporte pas la lecture de vidéos.
                                </video>
                            </div>
                        </div>
                        <div className="lg:col-span-7 w-full">
                            <ActivitiesAccordions />
                        </div>
                    </div>
                </section>

                <hr className="border-brand-blue-deep/10 max-w-7xl mx-auto px-4 md:px-8 lg:px-page my-16" />

                {/* SECTION 2 : LA GRILLE DE CARTES INTERACTIVES VERS LES PAGES DÉDIÉES */}
                <section className="max-w-7xl mx-auto px-4 md:px-8 lg:px-page">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <FadeIn direction="up" delay={0.1}>
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                                Nos Solutions Patrimoniales
                            </h2>
                            <p className="text-sm sm:text-base text-brand-blue-deep/60 font-light mt-4">
                                Explorez nos expertises dédiées pour découvrir nos analyses croisées, nos univers d'investissement et nos structurations sur mesure.
                            </p>
                        </FadeIn>
                    </div>

                    <SolutionsGrid />
                </section>

            </main>
            <Footer />
        </PageTransition>
    );
}