"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const leftNavLinks = [
  { name: "Accueil", href: "/" },
  { name: "À propos", href: "/about" },
  { name: "Notre démarche", href: "/notre-demarche" },
  { name: "Vos objectifs", href: "/services" },
];

const rightNavLinks = [
  // "Nos solutions" géré à part pour le méga-menu
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },

];

// Liste unique de vos 13 solutions
const solutions = [
  { name: "Assurance-vie", href: "/solutions/assurance-vie" },
  { name: "Contrat de Capitalisation", href: "/solutions/contrat-capitalisation" },
  { name: "Plan Epargne Retraite", href: "/solutions/plan-epargne-retraite" },
  { name: "Prévoyance", href: "/solutions/prevoyance" },
  { name: "Mutuelle Santé", href: "/solutions/mutuelle-sante" },
  { name: "Compte-titres ordinaire & PEA", href: "/solutions/cto-pea" },
  { name: "SCPI/Pierre-Papier", href: "/solutions/scpi" },
  { name: "Capital-Investissement & Private Equity", href: "/solutions/capital-investissement" },
  { name: "Bois, Forêts & Vignobles", href: "/solutions/bois-forets-vignobles" },
  { name: "Club Deals", href: "/solutions/club-deals" },
  { name: "Loi Girardin", href: "/solutions/loi-girardin" },
  { name: "Plan d'Epargne Entreprise", href: "/solutions/plan-epargne-entreprise" },
  { name: "Investissements Immobiliers", href: "/solutions/investissements-immobiliers" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsMenuOpen, setSolutionsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-6">
      <div
        className={cn(
          "max-w-7xl mx-auto flex items-center justify-between lg:justify-center relative px-6 py-2 lg:py-1",
          "bg-white/95 dark:bg-brand-blue-deep/95 backdrop-blur-md shadow-md rounded-2xl border border-white/20 dark:border-brand-blue-light/10"
        )}
      >
        {/* ================= NAVIGATION DESKTOP ================= */}
        <nav className="hidden lg:flex items-center justify-center w-full gap-8 xl:gap-12">
          
          {/* Liens de gauche */}
          <div className="flex items-center space-x-6 xl:space-x-8 justify-end flex-1">
            {leftNavLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "text-[11px] font-bold uppercase tracking-[0.2em] transition-colors relative group py-4",
                    isActive ? "text-brand-yellow" : "text-black dark:text-white"
                  )}
                >
                  {link.name}
                  <span className={cn("absolute bottom-2 left-0 h-0.5 bg-brand-yellow transition-all duration-300 group-hover:w-full", isActive ? "w-full" : "w-0")} />
                </Link>
              );
            })}
          </div>

          {/* Logo Central */}
          <Link href="/" className="relative flex items-center shrink-0 mx-4 group z-50">
            <div className="w-16 h-16 relative transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/HEMERE logo 200x200px-sRGB.png"
                alt="Héméré Capital Logo"
                fill
                className="object-contain"
              />
            </div>
          </Link>

          {/* Liens de droite */}
          <div className="flex items-center space-x-6 xl:space-x-8 justify-start flex-1">
            
            {/* Élément interactif : Nos Solutions */}
            <div 
              className="relative py-4"
              onMouseEnter={() => setSolutionsMenuOpen(true)}
              onMouseLeave={() => setSolutionsMenuOpen(false)}
            >
              <Link
                href="/solutions"
                className={cn(
                  "text-[11px] font-bold uppercase tracking-[0.2em] transition-colors flex items-center gap-1 cursor-pointer outline-none",
                  solutionsMenuOpen || pathname.startsWith("/solutions") ? "text-brand-yellow" : "text-black dark:text-white"
                )}
              >
                Nos solutions
                <ChevronDown size={12} className={cn("transition-transform duration-300", solutionsMenuOpen && "rotate-180")} />
              </Link>

              {/* Cadre Méga-Menu unique en Grille */}
              <AnimatePresence>
                {solutionsMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    // w-[640px] et grid-cols-2 répartissent vos 13 solutions proprement sur deux colonnes
                    className="absolute top-full left-1/2 -translate-x-1/2 w-[640px] bg-white dark:bg-brand-blue-deep rounded-2xl shadow-2xl border border-black/5 dark:border-white/10 p-6 grid grid-cols-2 gap-x-8 gap-y-3 z-50 mt-1"
                  >
                    {solutions.map((item) => (
                      <Link 
                        key={item.name}
                        href={item.href}
                        className="text-[12px] text-gray-600 dark:text-gray-300 hover:text-brand-yellow dark:hover:text-brand-yellow flex items-center gap-2 py-1 transition-colors duration-200"
                      >
                        {/* Petite puce ronde jaune esthétique */}
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow/60 shrink-0" />
                        <span className="truncate">{item.name}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Reste des liens de droite */}
            {rightNavLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "text-[11px] font-bold uppercase tracking-[0.2em] transition-colors relative group py-4",
                    isActive ? "text-brand-yellow" : "text-black dark:text-white"
                  )}
                >
                  {link.name}
                  <span className={cn("absolute bottom-2 left-0 h-0.5 bg-brand-yellow transition-all duration-300 group-hover:w-full", isActive ? "w-full" : "w-0")} />
                </Link>
              );
            })}

            <span className="h-4 w-[1px] bg-brand-blue-deep/10 dark:bg-white/20" />

            {/* Espace Client */}
            <Link
              href="https://my.wizio.fr/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-bold uppercase tracking-[0.2em] transition-all relative group py-4 text-brand-yellow"
            >
              Espace Client
              <span className="absolute bottom-2 left-0 w-0 h-0.5 bg-brand-yellow transition-all duration-500 group-hover:w-full" />
            </Link>
          </div>
        </nav>

        {/* ================= STRUCTURE MOBILE ================= */}
        <Link href="/" className="lg:hidden relative flex items-center group">
          <div className="w-12 h-12 relative">
            <Image
              src="/HEMERE logo 200x200px-sRGB.png"
              alt="Héméré Capital Logo"
              fill
              className="object-contain"
            />
          </div>
        </Link>

        <button
          className="lg:hidden p-2 text-brand-blue-deep dark:text-white transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu de navigation"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* ================= NAV OVERLAY MOBILE ================= */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white dark:bg-brand-blue-deep overflow-hidden mt-2 rounded-2xl shadow-xl border border-brand-blue-light/15"
          >
            <div className="flex flex-col p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              {leftNavLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-bold uppercase tracking-wider text-brand-blue-deep dark:text-white hover:text-brand-yellow transition-colors"
                >
                  {link.name}
                </Link>
              ))}

              {/* Accordéon Mobile */}
              <div className="flex flex-col">
                <button
                  onClick={() => setSolutionsMenuOpen(!solutionsMenuOpen)}
                  className="text-sm font-bold uppercase tracking-wider text-brand-blue-deep dark:text-white hover:text-brand-yellow flex items-center justify-between transition-colors"
                >
                  Nos solutions
                  <ChevronDown size={16} className={cn("transition-transform", solutionsMenuOpen && "rotate-180")} />
                </button>
                
                {solutionsMenuOpen && (
                  <div className="pl-4 mt-2 space-y-2.5 border-l border-brand-yellow/30 flex flex-col">
                    {solutions.map((sub) => (
                      <Link key={sub.name} href={sub.href} onClick={() => setMobileMenuOpen(false)} className="text-xs text-black ">
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {rightNavLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-bold uppercase tracking-wider text-brand-blue-deep dark:text-white hover:text-brand-yellow transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="h-[1px] bg-brand-blue-deep/5 dark:bg-white/10 my-2" />

              <Link
                href="https://my.wizio.fr/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold uppercase tracking-wider text-brand-yellow"
                onClick={() => setMobileMenuOpen(false)}
              >
                Espace Client
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}