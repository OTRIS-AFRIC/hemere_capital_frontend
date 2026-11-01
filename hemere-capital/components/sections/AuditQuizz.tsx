"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  ChevronLeft,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";

type Step = {
  id: number;
  question: string;
  subtitle?: string;
  type: "options" | "input";
  options?: { label: string; sublabel?: string; value: string }[];
  placeholder?: string;
  field?: string;
  inputType?: string;
};

const steps: Step[] = [
  {
    id: 1,
    question: "Votre objectif prioritaire ?",
    subtitle: "Orientons au mieux la simulation en fonction de votre objectif principal",
    type: "options",
    options: [
      { label: "Réduire mes impôts", sublabel: "Vous payez plus de 3000€ par an", value: "tax_reduction" },
      { label: "Investir dans l'immobilier", sublabel: "Et générer des revenus locatifs", value: "real_estate" },
      { label: "Préparer ma retraite", sublabel: "Quel que soit votre âge", value: "retirement" },
      { label: "Placer mes économies", sublabel: "Accessible dès 1 000€", value: "savings" },
    ]
  },
  {
    id: 2,
    question: "Combien payez-vous d'impôt sur le revenu ?",
    subtitle: "Essayons de trouver la meilleure loi de défiscalisation pour vous",
    type: "options",
    options: [
      { label: "Moins de 3 000€ par an", sublabel: "Soit moins 250€ par mois", value: "under_3k" },
      { label: "Entre 3 000€ et 6 000€", sublabel: "Soit plus de 250€ par mois", value: "3k_6k" },
      { label: "Entre 6 000€ et 10 000€", sublabel: "Soit plus de 500€ par mois", value: "6k_10k" },
      { label: "Plus 10 000€ par an", sublabel: "Soit plus de 800€ par mois", value: "over_10k" },
    ]
  },
  {
    id: 3,
    question: "Quel est votre âge ?",
    subtitle: "Pour déterminer une stratégie d'investissement utilisant le levier du crédit",
    type: "input",
    placeholder: "Ex. 45",
    field: "age"
  },
  {
    id: 4,
    question: "Concernant votre résidence principale ?",
    subtitle: "Précisons la meilleure stratégie d'investissement",
    type: "options",
    options: [
      { label: "Je suis propriétaire", sublabel: "de ma résidence principale", value: "owner" },
      { label: "Je suis locataire", sublabel: "de ma résidence principale", value: "tenant" },
      { label: "Logement de fonction", sublabel: "Je ne paye pas de loyer", value: "company_housing" },
      { label: "Je suis hébergé", sublabel: "Je ne paye pas de loyer", value: "hosted" },
    ]
  },
  {
    id: 5,
    question: "Code postal ?",
    subtitle: "Déterminons les meilleures villes pour investir dans votre région",
    type: "input",
    placeholder: "Ex: 69003",
    field: "zipcode"
  },
  {
    id: 6,
    question: "Votre nom complet ?",
    subtitle: "Pour personnaliser votre audit patrimonial",
    type: "input",
    placeholder: "Prénom Nom",
    field: "name"
  },
  {
    id: 7,
    question: "Votre adresse email ?",
    subtitle: "Où devons-nous vous envoyer votre audit ?",
    type: "input",
    placeholder: "exemple@mail.com",
    field: "email",
    inputType: "email"
  },
  {
    id: 8,
    question: "Votre numéro de téléphone ?",
    subtitle: "Indispensable pour valider votre demande d'audit",
    type: "input",
    placeholder: "06 00 00 00 00",
    field: "phone",
    inputType: "tel"
  }
];

export function AuditQuizz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const progress = ((currentStep + 1) / steps.length) * 100;

  const handleOptionSelect = (value: string) => {
    setFormData(prev => ({ ...prev, [steps[currentStep].question]: value }));
    if (currentStep < steps.length - 1) {
      setTimeout(() => setCurrentStep(prev => prev + 1), 300);
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const step = steps[currentStep];

  return (
    <section id="audit" className="py-24 lg:py-32 bg-brand-blue-deep dark:bg-brand-blue-deep text-white overflow-hidden min-h-[800px] flex flex-col justify-center">
      <div className="max-w-4xl mx-auto px-page w-full">

        {/* Intro Text */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-yellow font-bold tracking-widest uppercase text-xs mb-4 block">
              Vous accompagner
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Demandez votre <span className="font-accent italic text-brand-yellow font-normal">Audit</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              Répondez simplement à ce quizz pour découvrir comment optimiser votre patrimoine et votre fiscalité.
            </p>
          </motion.div>
        </div>

        {/* Quizz Container */}
        <div className="relative  rounded-[2.5rem]  p-8 lg:p-16 ">
          <AnimatePresence mode="wait">
            {!isCompleted ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="space-y-10"
              >
                {/* Header */}
                <div className="text-center lg:text-left">
                  <h3 className="text-3xl lg:text-4xl font-bold mb-3">{step.question}</h3>
                  {step.subtitle && <p className="text-white/50 text-lg">{step.subtitle}</p>}
                </div>

                {/* Interaction Area */}
                <div className="grid gap-4">
                  {step.type === "options" && step.options?.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(option.value)}
                      className="group relative flex items-center justify-between p-6 bg-white/5 hover:bg-brand-yellow rounded-2xl border border-white/10 hover:border-brand-yellow transition-all duration-300 text-left overflow-hidden"
                    >
                      <div className="flex-1">
                        <span className="block text-xl font-bold group-hover:text-brand-blue-deep transition-colors">
                          {option.label}
                        </span>
                        {option.sublabel && (
                          <span className="block text-sm text-white/40 group-hover:text-brand-blue-deep/60 transition-colors mt-1 font-light">
                            {option.sublabel}
                          </span>
                        )}
                      </div>
                      <ChevronRight className="w-6 h-6 text-brand-yellow group-hover:text-brand-blue-deep transition-all group-hover:translate-x-1" />
                    </button>
                  ))}

                  {step.type === "input" && (
                    <div className="max-w-md mx-auto w-full space-y-6">
                      <div className="relative">
                        <Input
                          type={step.inputType || "text"}
                          placeholder={step.placeholder}
                          className="h-20 bg-white/5 rounded-2xl text-2xl px-8 focus:ring-brand-yellow focus:border-brand-yellow text-center lg:text-left"
                          onChange={(e) => setFormData(prev => ({ ...prev, [step.field!]: e.target.value }))}
                        />
                        {step.field === "age" && <span className="absolute right-8 top-1/2 -translate-y-1/2 text-xl text-white/30 font-bold uppercase tracking-widest">ans</span>}
                      </div>
                      <Button
                        size="lg"
                        onClick={handleNext}
                        className="w-full h-16 bg-brand-yellow text-brand-blue-deep hover:bg-brand-yellow/90 font-bold text-lg rounded-2xl"
                      >
                        {currentStep === steps.length - 1 ? "Recevoir mon audit gratuit" : "Suivant"}
                      </Button>
                      {currentStep === steps.length - 1 && (
                        <p className="text-center text-xs text-white/30 mt-4">
                          En validant, vous acceptez d'être recontacté pour l'envoi de vos résultats.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-8"
              >
                <div className="w-24 h-24 bg-brand-yellow/20 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 className="w-12 h-12 text-brand-yellow" />
                </div>
                <h3 className="text-4xl font-bold">Audit en cours de préparation</h3>
                <p className="text-white/60 text-lg max-w-lg mx-auto leading-relaxed">
                  Merci pour votre confiance. Un conseiller va analyser vos réponses et vous recontactera sous 48h avec une stratégie personnalisée.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsCompleted(false);
                    setCurrentStep(0);
                    setFormData({});
                  }}
                  className="border-white/20 text-white hover:bg-white/10 rounded-xl px-10 h-14"
                >
                  Recommencer la simulation
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer Navigation & Progress */}
          {!isCompleted && (
            <div className="mt-16 pt-8 border-t border-white/10">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8">
                <button
                  onClick={handleBack}
                  disabled={currentStep === 0}
                  className="flex items-center text-white/40 hover:text-white disabled:opacity-0 transition-all font-medium group"
                >
                  <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
                  Retour
                </button>
                <span className="text-brand-yellow font-bold text-sm tracking-widest uppercase">
                  Étape {currentStep + 1} sur {steps.length}
                </span>
                <div className="w-24 hidden sm:block" /> {/* Spacer */}
              </div>

              {/* Modern Progress Bar using Shadcn UI */}
              <div className="space-y-3">
                <Progress
                  value={progress}
                  className="h-2 bg-white/10"
                  indicatorClassName="bg-brand-yellow shadow-[0_0_15px_rgba(255,222,149,0.5)]"
                />
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest">
                  <span className="text-white/30">Progression</span>
                  <span className="text-brand-yellow">{Math.round(progress)}% complété</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/4 -left-20 w-64 h-64 bg-brand-yellow/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-1/4 -right-20 w-64 h-64 bg-brand-blue-main/20 blur-[120px] rounded-full pointer-events-none" />
      </div>
    </section>
  );
}
