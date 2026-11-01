"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ShieldCheck } from "lucide-react";

interface AccordionItem {
  title: string;
  content: string;
  agreements: string[];
}

export function ActivitiesAccordions() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // Le premier est ouvert par défaut

  const activities: AccordionItem[] = [
    {
      title: "Conseil en stratégie patrimoniale & investissements financiers",
      content: "Nous élaborons des allocations d’actifs personnalisées et sélectionnons les supports d’investissement les plus adaptés à votre profil, votre fiscalité et votre horizon de placement. Notre analyse croisée des marchés et de votre situation permet de construire des portefeuilles équilibrés, performants et résilients dans la durée.",
      agreements: ["Conseiller en Investissements Financiers (CIF)", "Membre de la CNCGP", "Activité supervisée par l’AMF"]
    },
    {
      title: "Protection du patrimoine & ingénierie assurantielle",
      content: "Préserver votre capital et anticiper les aléas de la vie exige une couverture sur mesure. Nous comparons et sélectionnons les meilleures solutions d’assurance (vie, prévoyance, santé, responsabilité, épargne retraite) pour sécuriser vos proches, optimiser la transmission de votre patrimoine et vous offrir une sérénité durable.",
      agreements: ["Courtier en Assurance / Réassurance (COA)", "Immatriculé à l’ORIAS sous le n° 25002145"]
    },
    {
      title: "Financement & ingénierie bancaire",
      content: "Que ce soit pour un investissement immobilier, un projet entrepreneurial ou une optimisation de trésorerie, nous structurons et négocions pour vous les financements les plus adaptés auprès de notre réseau de partenaires. Notre rôle : obtenir les meilleures conditions, réduire les coûts de crédit et fluidifier le montage de vos opérations.",
      agreements: ["Courtier en Opérations de Banque et Services de Paiement (COBSP/CIOBSP)", "Immatriculé à l’ORIAS sous le n° 25002145"]
    },
    {
      title: "Conseil & accompagnement immobilier",
      content: "De la recherche de biens à la négociation, en passant par l’analyse de rentabilité et l’accompagnement transactionnel, nous sécurisons vos projets immobiliers. Nous intervenons sur l’acquisition, la vente ou la cession de biens résidentiels, patrimoniaux et fonds de commerce, avec une exigence constante de transparence et d’efficacité opérationnelle.",
      agreements: ["Titulaire de la Carte Professionnelle « Transactions sur immeubles et fonds de commerce » (CPI 75 01 2025 000 000 156)", "Délivrée par la CCI Paris Île-de-France", "Activité exercée sans réception de fonds, effets ou valeurs"]
    }
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {activities.map((item, idx) => {
        const isOpen = openIndex === idx;

        return (
          <div 
            key={idx}
            className={`border rounded-2xl transition-all duration-300 bg-white ${isOpen ? "border-brand-yellow shadow-md" : "border-brand-blue-deep/10 hover:border-brand-blue-deep/30"}`}
          >
            {/* En-tête cliquable */}
            <button
              onClick={() => toggleAccordion(idx)}
              className="w-full p-6 flex justify-between items-center text-left space-x-4 focus:outline-none"
            >
              <h3 className="text-base sm:text-lg font-bold text-brand-blue-deep tracking-tight">
                {item.title}
              </h3>
              <div className={`p-2 bg-brand-blue-deep/5 rounded-full text-brand-blue-deep transition-transform duration-300 ${isOpen ? "rotate-180 bg-brand-yellow/20 text-brand-blue-deep" : ""}`}>
                <ChevronDown className="w-5 h-5" />
              </div>
            </button>

            {/* Zone de contenu déroulante */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-2 border-t border-brand-blue-deep/5 space-y-4">
                    <p className="text-sm sm:text-base text-brand-blue-deep/70 font-light leading-relaxed">
                      {item.content}
                    </p>
                    
                    {/* Les Badges Réglementaires demandés */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {item.agreements.map((badge, bIdx) => (
                        <span 
                          key={bIdx}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-blue-deep/5 text-brand-blue-deep/80 rounded-lg text-xs font-medium border border-brand-blue-deep/5"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-brand-yellow" />
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}