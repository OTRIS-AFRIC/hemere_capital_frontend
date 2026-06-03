"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronRight,
  ChevronLeft,
  Clock,
  ArrowRight
} from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { cn } from "@/lib/utils";
import Image from "next/image";

const timeSlots = [
  "09:00", "10:30", "11:00", "14:00", "15:30", "17:00"
];

const days = [
  { day: "Lundi", date: "04 Mai", available: true },
  { day: "Mardi", date: "05 Mai", available: true },
  { day: "Mercredi", date: "06 Mai", available: false },
  { day: "Jeudi", date: "07 Mai", available: true },
  { day: "Vendredi", date: "08 Mai", available: true },
];

export function Agenda() {
  const [selectedDay, setSelectedDay] = useState(days[0].date);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  return (
    <section id="agenda" className="py-24 lg:py-40 bg-white dark:bg-brand-blue-deep px-page">
      <div className="max-w-7xl mx-auto">

        {/* Header - Editorial Style */}
        <div className="grid lg:grid-cols-12 gap-8 mb-20 items-end">
          <div className="lg:col-span-8">
            <FadeIn>
              <h2 className="text-4xl lg:text-6xl font-bold text-brand-blue-deep dark:text-white leading-tight tracking-tight mb-6">
                Prendre <br />
                <span className="font-accent italic text-brand-yellow font-normal">rendez-vous.</span>
              </h2>
              <div className="h-[2px] w-24 bg-brand-yellow" />
            </FadeIn>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <FadeIn delay={0.2}>
              <p className="text-brand-yellow font-bold text-lg lg:text-xl font-accent italic mb-2">
                Mon agenda
              </p>
              <p className="text-brand-blue-deep/40 dark:text-white/40 text-sm uppercase tracking-widest font-bold">
                Consultation privée
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Content - Architectural Split */}
        <div className="grid lg:grid-cols-12 border-t border-brand-blue-deep/10 dark:border-white/10">

          {/* Left Column: Portrait & Identity (Sharp) */}
          <div className="lg:col-span-4 py-16 lg:pr-16 border-r border-brand-blue-deep/10 dark:border-white/10">
            <FadeIn className="space-y-10">
              <div className="relative aspect-[3/4] grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden">
                <Image
                  src="/hemeres.jpg"
                  alt="Emmanuel SALÉ"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <h3 className="text-3xl font-bold text-brand-blue-deep dark:text-white uppercase tracking-tighter">
                  Emmanuel SALÉ
                </h3>
                <p className="text-brand-blue-deep/60 dark:text-white/60 text-lg leading-relaxed">
                  Conseiller En Gestion de Patrimoine
                  <br />
                  <span className="text-brand-yellow font-accent italic">Expertise & Conformité</span>
                </p>
              </div>

              {/* <div className="pt-10 border-t border-brand-blue-deep/5 space-y-6">
                {["Visioconférence", "Appel téléphonique", "Au cabinet"].map((mode) => (
                  <div key={mode} className="flex items-center justify-between group cursor-pointer">
                    <span className="text-sm font-bold uppercase tracking-widest text-brand-blue-deep/40 dark:text-white/40 group-hover:text-brand-yellow transition-colors">
                      {mode}
                    </span>
                    <ArrowRight className="w-4 h-4 text-brand-yellow opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                  </div>
                ))}
              </div> */}
            </FadeIn>
          </div>

          {/* Right Column: Interactive Agenda (Minimalist Grid) */}
          <div className="lg:col-span-8 py-16 lg:pl-16">
            <FadeIn delay={0.3} className="space-y-16">

              {/* Day Selection - Sharp List */}
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-brand-blue-deep/30 dark:text-white/30">
                    Sélection du jour
                  </h4>
                  <div className="flex space-x-8">
                    <ChevronLeft className="w-5 h-5 text-brand-blue-deep/20 cursor-pointer hover:text-brand-yellow transition-colors" />
                    <ChevronRight className="w-5 h-5 text-brand-blue-deep/20 cursor-pointer hover:text-brand-yellow transition-colors" />
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-0 border-y border-brand-blue-deep/10 dark:border-white/10">
                  {days.map((day) => (
                    <button
                      key={day.date}
                      disabled={!day.available}
                      onClick={() => setSelectedDay(day.date)}
                      className={cn(
                        "flex flex-col items-center justify-center p-8 transition-all duration-500 border-x border-transparent first:border-l-0 last:border-r-0",
                        selectedDay === day.date
                          ? "bg-brand-blue-deep text-white"
                          : day.available
                            ? "bg-transparent text-brand-blue-deep dark:text-white hover:bg-brand-blue-deep/[0.02]"
                            : "opacity-10 grayscale cursor-not-allowed"
                      )}
                    >
                      <span className="text-[10px] font-bold uppercase tracking-widest mb-3 opacity-50">{day.day}</span>
                      <span className="text-xl font-bold tracking-tighter">{day.date}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Slot Selection - Sharp Grid */}
              <div className="space-y-8">
                <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-brand-blue-deep/30 dark:text-white/30">
                  Horaires disponibles
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-0 border border-brand-blue-deep/10 dark:border-white/10">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={cn(
                        "flex items-center justify-center p-8 border border-brand-blue-deep/5 dark:border-white/5 transition-all duration-300 font-bold text-lg",
                        selectedSlot === slot
                          ? "bg-brand-yellow text-brand-blue-deep border-brand-yellow"
                          : "text-brand-blue-deep dark:text-white hover:bg-brand-yellow hover:text-brand-blue-deep hover:border-brand-yellow"
                      )}
                    >
                      <Clock className="w-4 h-4 mr-3 opacity-50" />
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-sm text-brand-blue-deep/40 dark:text-white/40 font-light italic">
                  * Confirmation immédiate par email
                </div>
                <button
                  disabled={!selectedSlot}
                  className={cn(
                    "px-12 py-6 rounded-sm font-bold uppercase tracking-widest text-sm transition-all duration-500 flex items-center group",
                    selectedSlot
                      ? "bg-brand-blue-deep text-white dark:bg-brand-yellow dark:text-brand-blue-deep"
                      : "bg-brand-blue-deep/5 text-brand-blue-deep/20 cursor-not-allowed"
                  )}
                >
                  Confirmer le rendez-vous
                  <ArrowRight className="ml-4 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>

            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
