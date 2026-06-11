"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/motion/PageTransition";
import { GenesisSection } from "@/components/about/GenesisSection";
import { FounderSection } from "@/components/about/FounderSection";
import { IndependenceSection } from "@/components/about/IndependenceSection";
import { ValuesSection } from "@/components/about/ValuesSection";

export default function QuiSommesNous() {
  return (
    <PageTransition>
        <Navbar />
        <main className="min-h-screen bg-white overflow-hidden">
            <GenesisSection />
            <FounderSection />
            <IndependenceSection />
            <ValuesSection />
        </main>
        <Footer />
    </PageTransition>
  );
}