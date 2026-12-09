"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

const TEXT =
  "Votre patrimoine : c'est votre histoire, le fruit de votre travail, de vos choix et de vos projets. Il mérite mieux qu'une succession de produits ; il demande une vision d'ensemble, de la méthode et du temps. Nous prenons celui de vous écouter, d'analyser votre situation dans sa globalité, afin de bâtir avec vous une stratégie cohérente, documentée et pilotée dans la durée.";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {children}
    </motion.span>
  );
}

export function Philosophy() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const imageY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);
  const words = TEXT.split(" ");

  return (
    <section id="philosophie" className="scroll-mt-24 bg-white px-4 py-24 md:px-8 lg:px-page lg:py-36">
      <div ref={ref} className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          {/* Arche : forme douce, en écho aux colonnes du logo */}
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-t-[12rem] rounded-b-[2rem]">
            <motion.div style={{ y: imageY }} className="absolute inset-0 -top-[8%] h-[116%]">
              <Image
                src="/Photo9 .JPG"
                alt="Emmanuel SALÉ en rendez-vous avec un client"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[60%_center]"
              />
            </motion.div>
          </div>
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-brand-blue-deep px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-yellow lg:left-8 lg:translate-x-0">
            Notre philosophie
          </span>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          <p className="text-2xl leading-snug font-medium text-brand-blue-deep sm:text-3xl lg:text-[2.1rem] lg:leading-[1.35]">
            {reduce ? (
              TEXT
            ) : (
              <>
                <span className="sr-only">{TEXT}</span>
                <span aria-hidden>
                  {words.map((w, i) => (
                    <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                      {w}
                    </Word>
                  ))}
                </span>
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
