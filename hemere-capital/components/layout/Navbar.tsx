"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, User, Shield, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Accueil", href: "/" },
  { name: "Qui sommes-nous", href: "/about" },
  { name: "Notre démarche", href: "/notre-demarche" },
  { name: "Vos objectifs patrimoniaux", href: "/services" },
  { name: "Nos solutions", href: "/solutions" },
  // { name: "Simulation", href: "#audit-v2" },
  // { name: "Agenda", href: "#agenda" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 pt-6">
      <div
        className={cn(
          "max-w-7xl mx-auto flex items-center justify-between transition-all duration-300",
          isScrolled
            ? "bg-white/90 dark:bg-brand-blue-deep/90 backdrop-blur-md shadow-lg rounded-2xl px-6 py-2 lg:px-8 border border-white/20 dark:border-brand-blue-light/10"
            : "bg-transparent px-4 lg:px-0 py-0"
        )}
      >
        {/* Logo */}
        <Link href="/" className="relative flex items-center group">
          <div className="w-20 h-20 relative mr-3 transition-transform duration-300 group-hover:scale-110">
            <Image
              src="/HEMERE logo 200x200px-sRGB.png"
              alt="Héméré Capital Logo"
              fill
              className="object-contain"
            />
          </div>
          {/* <span className={cn(
            "font-bold text-xl tracking-tight transition-colors",
            isScrolled ? "text-brand-blue-deep dark:text-white" : "text-white"
          )}>
            HEMERE <span className="text-brand-yellow font-accent font-normal italic">Capital</span>
          </span> */}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className={cn(
                "text-sm font-medium hover:text-brand-yellow transition-colors relative group",
                isScrolled ? "text-brand-blue-deep/80 dark:text-white/80" : "text-white/90"
              )}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-yellow transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          {/* <Link
            href="/admin"
            className={cn(
              "group flex items-center space-x-4 text-[11px] font-bold uppercase tracking-[0.2em] transition-all",
              isScrolled ? "text-brand-blue-deep" : "text-white"
            )}
          >
            <span className="relative">
              Espace Admin
              <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-brand-yellow transition-all duration-500 group-hover:w-full" />
            </span>
            <div className="w-9 h-9 rounded-full border border-brand-yellow/30 flex items-center justify-center group-hover:bg-brand-yellow group-hover:border-brand-yellow transition-all duration-300">
              <Shield className="w-4 h-4 group-hover:text-brand-blue-deep transition-colors" />
            </div>
          </Link> */}

          {/* <Link
            href="https://my.wizio.fr/"
            target="blank"
            className={cn(
              "group flex items-center space-x-4 text-[11px] font-bold uppercase tracking-[0.2em] transition-all",
              isScrolled ? "text-brand-blue-deep" : "text-white"
            )}
          >
            <span className="relative">
              Espace Client
              <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-brand-yellow transition-all duration-500 group-hover:w-full" />
            </span>
            <div className="w-9 h-9 rounded-full border border-brand-yellow/30 flex items-center justify-center group-hover:bg-brand-yellow group-hover:border-brand-yellow transition-all duration-300">
              <User className="w-4 h-4 group-hover:text-brand-blue-deep transition-colors" />
            </div>
          </Link> */}

          <Link
            href="/contact"
            className={cn(
              "group flex items-center space-x-4 text-[11px] font-bold uppercase tracking-[0.2em] transition-all",
              isScrolled ? "text-brand-blue-deep" : "text-white"
            )}
          >
            <span className="relative">
              Contact
              <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-brand-yellow transition-all duration-500 group-hover:w-full" />
            </span>
            <div className="w-9 h-9 rounded-full border border-brand-yellow flex items-center justify-center group-hover:bg-brand-yellow group-hover:border-brand-yellow transition-all duration-300">
              <PhoneCall className="w-4 h-4 group-hover:text-brand-blue-deep transition-colors" />
            </div>
          </Link>

        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className={cn(
            "lg:hidden p-2 transition-colors",
            isScrolled ? "text-brand-blue-deep dark:text-white" : "text-white"
          )}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white dark:bg-brand-blue-deep overflow-hidden mt-4 rounded-2xl shadow-xl border border-brand-blue-light/20"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-brand-blue-deep dark:text-white hover:text-brand-yellow transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/admin"
                className={cn(
                  "group flex items-center space-x-4 text-[11px] font-bold uppercase tracking-[0.2em] transition-all",
                  "text-brand-blue-deep dark:text-white"
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="relative">
                  Espace Admin
                  <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-brand-yellow transition-all duration-500 group-hover:w-full" />
                </span>
                <div className="w-9 h-9 rounded-full border border-brand-yellow/30 flex items-center justify-center group-hover:bg-brand-yellow group-hover:border-brand-yellow transition-all duration-300">
                  <Shield className="w-4 h-4 group-hover:text-brand-blue-deep transition-colors" />
                </div>
              </Link>

              <Link
                href="/contact"
                className={cn(
                  "group flex items-center space-x-4 text-[11px] font-bold uppercase tracking-[0.2em] transition-all",
                  "text-brand-blue-deep dark:text-white"
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="relative">
                  Contact
                  <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-brand-yellow transition-all duration-500 group-hover:w-full" />
                </span>
                <div className="w-9 h-9 rounded-full border border-brand-yellow/30 flex items-center justify-center group-hover:bg-brand-yellow group-hover:border-brand-yellow transition-all duration-300">
                  <PhoneCall className="w-4 h-4 group-hover:text-brand-blue-deep transition-colors" />
                </div>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
