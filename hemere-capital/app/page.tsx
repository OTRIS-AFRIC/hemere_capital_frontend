import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroV2 } from "@/components/sections/HeroV2";
import { HeroV3 } from "@/components/sections/HeroV3";
import { About } from "@/components/sections/About";
import { PageTransition } from "@/components/motion/PageTransition";
import { HeroTransition } from "@/components/sections/HeroTransition";
import { Transition } from "@/components/sections/Transition";
import { KeyMetrics } from "@/components/sections/KeyMetrics";
import { VosBesoins } from "@/components/sections/VosBesoins";
import { ExpertisesSingulieres } from "@/components/solutions/ExpertisesSingulieres";
import { SolutionsConseils } from "@/components/solutions/SolutionsConseils";
import { SolutionsPlacements } from "@/components/solutions/SolutionsPlacements";

// Dynamic imports for components below the fold
const Services = dynamic(() => import("@/components/sections/Services").then(mod => mod.Services));
const Accreditations = dynamic(() => import("@/components/sections/Accreditations").then(mod => mod.Accreditations));
const AuditQuizzV2 = dynamic(() => import("@/components/sections/AuditQuizzV2").then(mod => mod.AuditQuizzV2));
const Agenda = dynamic(() => import("@/components/sections/Agenda").then(mod => mod.Agenda));
const Contact = dynamic(() => import("@/components/sections/Contact").then(mod => mod.Contact));

export default function Home() {
  return (
    <PageTransition>
      <Navbar />
      <main>
        <HeroV3 />
        {/* <HeroV2 /> */}
        <Transition />
        {/* <HeroTransition /> */}
        <KeyMetrics />
        <VosBesoins />
        {/* <AuditQuizzV2 /> */}
        {/* <Contact /> */}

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
