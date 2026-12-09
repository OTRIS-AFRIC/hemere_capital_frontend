"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

/** Ligne éditoriale du script : « Trois mots-clés : clarté, cohérence, durée. » */
const KEYWORDS = ["Clarté", "Cohérence", "Durée"];

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-brand-blue-deep">
      <div className="relative flex min-h-[100svh] items-end overflow-hidden">
        {/* Photo en fond */}
        <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0 -top-[10%] h-[120%]">
          <Image src="/hero.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-brand-blue-deep/70" />

        <div className="relative mx-auto grid w-full max-w-7xl items-end gap-10 px-4 pt-36 pb-16 md:px-8 lg:grid-cols-12 lg:px-page lg:pb-24">
          {/* Texte */}
          <div className="lg:col-span-7">
            <p className="anim-fade-up mb-8 text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
              Conseil en gestion de patrimoine · Paris
            </p>

            <h1 className="text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl xl:text-[4.6rem]">
              {["Notre expertise", "patrimoniale"].map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <span className="anim-rise block" style={{ animationDelay: `${0.1 + i * 0.12}s` }}>
                    {line}
                  </span>
                </span>
              ))}
              <span className="block overflow-hidden pb-2">
                <span className="anim-rise block font-accent font-normal italic text-white/80" style={{ animationDelay: "0.34s" }}>
                  au service de vos ambitions
                </span>
              </span>
            </h1>

            <p style={{ animationDelay: "0.55s" }} className="anim-fade-up mt-8 max-w-lg text-lg leading-relaxed text-white/80">
              Structurer, optimiser et transmettre votre patrimoine avec un interlocuteur dédié et une stratégie construite pour vous.
            </p>

            <div style={{ animationDelay: "0.7s" }} className="anim-fade-up mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pr-2 pl-7 font-medium text-brand-blue-deep transition-colors hover:bg-brand-cream"
              >
                Prendre rendez-vous
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-yellow text-brand-blue-deep transition-transform duration-500 group-hover:rotate-[-45deg]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
              <Link href="#philosophie" className="group inline-flex items-center gap-2 px-2 font-medium text-white">
                Découvrir notre approche
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
              </Link>
            </div>
          </div>

          {/* Promesse centrale du script */}
          <div
            style={{ animationDelay: "1s" }}
            className="anim-fade-up rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl lg:col-span-4 lg:col-start-9"
          >
            <p className="font-accent text-lg italic leading-snug text-white">
              Un conseil patrimonial global, sur mesure, porté par un interlocuteur dédié, dans un cabinet à taille humaine.
            </p>
          </div>
        </div>
      </div>

      {/* Mots-clés en défilement continu */}
      <div className="overflow-hidden bg-brand-yellow py-4 lg:py-5" aria-label="Clarté, cohérence, durée">
        <div className="flex w-max animate-marquee" aria-hidden>
          {Array.from({ length: 8 }).flatMap((_, i) =>
            KEYWORDS.map((k) => (
              <span
                key={`${i}-${k}`}
                className="flex items-center gap-6 px-3 font-accent text-xl italic leading-none text-brand-blue-deep sm:text-2xl lg:gap-10 lg:px-5 lg:text-3xl"
              >
                {k}
                <span className="h-1.5 w-1.5 rounded-full bg-brand-blue-deep" />
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  );
}
