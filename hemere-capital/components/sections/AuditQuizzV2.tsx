"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Shield,
  Building,
  PiggyBank
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Step = {
  id: number;
  question: string;
  subtitle?: string;
  type: "options" | "input";
  options?: { label: string; sublabel?: string; value: string; icon?: any }[];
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
      { label: "Réduire mes impôts", sublabel: "Vous payez plus de 3000€ par an", value: "tax_reduction", icon: Shield },
      { label: "Investir dans l'immobilier", sublabel: "Et générer des revenus locatifs", value: "real_estate", icon: Building },
      { label: "Préparer ma retraite", sublabel: "Quel que soit votre âge", value: "retirement", icon: TrendingUp },
      { label: "Placer mes économies", sublabel: "Accessible dès 1 000€", value: "savings", icon: PiggyBank },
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

export function AuditQuizzV2() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const progress = ((currentStep + 1) / steps.length) * 100;

  const handleOptionSelect = (value: string) => {
    setFormData(prev => ({ ...prev, [steps[currentStep].question]: value }));
    if (currentStep < steps.length - 1) {
      setTimeout(() => setCurrentStep(prev => prev + 1), 300);
    } else {
      setIsCompleted(true);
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
    <section id="audit-v2" className="py-20 lg:py-28 bg-brand-blue-deep px-page relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-yellow/[0.02] blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Main Interface Container */}
        <div className=" overflow-hidden flex flex-col lg:flex-row min-h-[650px]">

          {/* Left Side: Sidebar Context (Fixed width on desktop) */}
          <div className="lg:w-[380px] p-10 lg:p-14 flex flex-col justify-between">
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="w-12 h-1 bg-brand-yellow rounded-full" />
                <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
                  Votre <span className="text-brand-yellow font-accent italic font-normal">Audit</span> personnalisé.
                </h2>
                <p className="text-white/40 text-sm lg:text-base leading-relaxed">
                  {/* Répondez à quelques questions pour définir votre stratégie d'investissement. */}
                  Vous souhaitez découvrir en quoi
                  je peux vous accompagner dans le développement de votre patrimoine,
                  l'optimisation de votre fiscalité ou la définition de la meilleure
                  stratégie d'investissement en fonction de votre profil ?
                  Répondez simplement à ce quizz.
                </p>
              </motion.div>
            </div>

            {/* Progress indicator */}
            <div className="mt-12 lg:mt-0">
              <div className="flex justify-between items-end mb-4">
                <span className="text-[12px] font-bold text-white/30 uppercase">Progression</span>
                <span className="text-brand-yellow font-bold text-sm tracking-widest">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-1 bg-white/10" indicatorClassName="bg-brand-yellow" />
              <div className="mt-6 flex items-center justify-between">
                <button
                  onClick={handleBack}
                  className={cn(
                    "flex items-center text-sm font-bold text-white/20 hover:text-white uppercase transition-all",
                    currentStep === 0 && "opacity-0 pointer-events-none"
                  )}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Retour
                </button>
                <span className="text-[12px] font-bold text-white/20 uppercase">Étape {currentStep + 1} / {steps.length}</span>
              </div>
            </div>
          </div>

          {/* Right Side: Dynamic Content */}
          <div className="flex-1 p-10 lg:p-20 flex flex-col justify-center bg-white/[0.01]">
            <AnimatePresence mode="wait">
              {!isCompleted ? (
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="w-full max-w-xl mx-auto space-y-12"
                >
                  {/* Step Title */}
                  <div className="text-center lg:text-left space-y-3">
                    <h3 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
                      {step.question}
                    </h3>
                    {step.subtitle && (
                      <p className="text-white/50 text-lg font-light italic">
                        {step.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Options/Input */}
                  <div className="grid gap-4">
                    {step.type === "options" && step.options?.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleOptionSelect(option.value)}
                        className="group relative flex items-center p-6 bg-white/5 hover:bg-brand-yellow rounded-2xl border border-white/5 hover:border-brand-yellow transition-all duration-300 text-left overflow-hidden"
                      >
                        {option.icon && (
                          <div className="mr-6 p-3 rounded-xl bg-brand-yellow/10 text-brand-yellow group-hover:bg-brand-blue-deep group-hover:text-brand-yellow transition-colors">
                            <option.icon className="w-5 h-5" />
                          </div>
                        )}
                        <div className="flex-1">
                          <span className="block text-xl font-bold text-white group-hover:text-brand-blue-deep transition-colors">
                            {option.label}
                          </span>
                          {option.sublabel && (
                            <span className="block text-sm text-white/40 group-hover:text-brand-blue-deep/60 transition-colors mt-1 font-light">
                              {option.sublabel}
                            </span>
                          )}
                        </div>
                        <ChevronRight className="w-5 h-5 text-white/20 group-hover:text-brand-blue-deep transition-all group-hover:translate-x-1" />
                      </button>
                    ))}

                    {step.type === "input" && (
                      <div className="space-y-8">
                        <div className="relative">
                          <Input
                            type={step.inputType || "text"}
                            placeholder={step.placeholder}
                            autoFocus
                            value={formData[step.field!] || ""}
                            className="h-20 bg-white/5 border-white/10 focus:border-brand-yellow rounded-2xl text-2xl px-8 transition-all text-white placeholder:text-white/10"
                            onChange={(e) => setFormData(prev => ({ ...prev, [step.field!]: e.target.value }))}
                            onKeyDown={(e) => e.key === "Enter" && formData[step.field!] && handleNext()}
                          />
                          {step.field === "age" && <span className="absolute right-8 top-1/2 -translate-y-1/2 text-xl text-white/20 font-bold">ANS</span>}
                        </div>

                        <AnimatePresence>
                          {formData[step.field!] && formData[step.field!].length > 0 && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 10 }}
                            >
                              <Button
                                size="lg"
                                onClick={handleNext}
                                className="w-full h-16 bg-brand-yellow text-brand-blue-deep hover:bg-brand-yellow/90 font-bold text-lg rounded-2xl group shadow-lg shadow-brand-yellow/10"
                              >
                                {currentStep === steps.length - 1 ? "Découvrir mes résultats" : "Continuer"}
                                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                              </Button>
                            </motion.div>
                          )}
                        </AnimatePresence>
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
                  <div className="w-24 h-24 bg-brand-yellow/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-12 h-12 text-brand-yellow" />
                  </div>
                  <div className="space-y-6">
                    <h3 className="text-4xl lg:text-5xl font-bold text-white">C'est parfait !</h3>
                    <div className="space-y-4">
                      <p className="text-white/60 text-lg lg:text-xl max-w-xl mx-auto font-light leading-relaxed">
                        Toutes les données sont bien enregistrées et sécurisées. Nous allons à présent les analyser pour déterminer la meilleure stratégie pour répondre à vos objectifs en fonction de votre profil.
                      </p>
                      <p className="text-brand-yellow font-accent italic text-xl">
                        Nous reviendrons vers vous très rapidement.
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsCompleted(false);
                      setCurrentStep(0);
                      setFormData({});
                    }}
                    className="border-white/10 text-primary hover:bg-white hover:text-brand-blue-deep rounded-xl px-10 h-14 font-bold"
                  >
                    Nouvelle simulation
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
