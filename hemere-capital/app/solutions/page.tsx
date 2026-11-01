"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/motion/PageTransition";
import { SolutionsHero } from "@/components/solutions/SolutionsHero";
import { SolutionsIntro } from "@/components/solutions/SolutionsIntro";
import { SolutionsConseils } from "@/components/solutions/SolutionsConseils";
import { ExpertisesSingulieres } from "@/components/solutions/ExpertisesSingulieres";
import { SolutionsPlacements } from "@/components/solutions/SolutionsPlacements";

export default function SolutionsPage() {
  return (
    <PageTransition>
      <Navbar />
      <main className="min-h-screen bg-white text-brand-blue-deep pt-20 overflow-hidden">
        
        {/* HERO SECTION */}
        <SolutionsHero />

        {/* SECTION INTRODUCTION (Média + Texte) */}
        <SolutionsIntro />

        {/* SECTION 1 : NOS SOLUTIONS CONSEILS (Fond bleu profond) */}
        <SolutionsConseils />

        {/* SECTION 2 : NOS EXPERTISES SINGULIÈRES (Fond blanc / Cartes claires) */}
        <ExpertisesSingulieres />

        {/* SECTION 3 : NOS SOLUTIONS PLACEMENTS (Fond beige / Grille des solutions) */}
        <SolutionsPlacements />

      </main>
      <Footer />
    </PageTransition>
  );
}