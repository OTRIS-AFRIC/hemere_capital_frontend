"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/motion/PageTransition";
import { GenesisSection } from "@/components/about/GenesisSection";
import { IndependenceSection } from "@/components/about/IndependenceSection";
import { TeamSection } from "@/components/about/TeamSection";
import { FounderSection } from "@/components/about/FounderSection";
import { ValuesSection } from "@/components/about/ValuesSection";

export default function QuiSommesNous() {
  return (
    <PageTransition>
      <Navbar />
      <main className="min-h-screen bg-white text-brand-blue-deep overflow-hidden pt-20">
        <GenesisSection />
        <IndependenceSection />
        <TeamSection />
        <FounderSection />
        <ValuesSection />
      </main>
      <Footer />
    </PageTransition>
  );
}