"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FadeIn } from "@/components/motion/FadeIn";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/motion/PageTransition";
import { Phone, Mail, MapPin, Clock, ShieldCheck, ArrowRight, CheckCircle2, ChevronRight, Home } from "lucide-react";

export function FormContact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    profile: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <PageTransition>
      <Navbar />
      <main className="min-h-screen bg-white text-brand-blue-deep pt-20 overflow-hidden">
        
        {/* ================= 1. HERO BANNER DE CONTACT ================= */}
        <section className="relative w-full h-[320px] sm:h-[400px] md:h-[450px] flex items-center justify-start overflow-hidden">
          <Image
            src="/hero.jpg"
            alt="Contact - HÉMÉRÉ CAPITAL"
            fill
            priority
            className="object-cover object-center"
          />
          <div 
            className="absolute inset-0 bg-[#313E45]/80 mix-blend-multiply" 
            aria-hidden="true" 
          />
          <div className="absolute inset-0 bg-black/40" />

          <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-page w-full relative z-10 text-white">
            <FadeIn direction="up">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-bold tracking-wider uppercase mb-3">
                NOUS CONTACTER
              </h1>
              <p className="text-base sm:text-xl text-gray-200 font-light max-w-2xl">
                Consultation, étude patrimoniale et accompagnement sur-mesure.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ================= 2. BREADCRUMB ================= */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-page py-6 border-b border-gray-100">
          <nav className="flex items-center space-x-2 text-xs md:text-sm text-gray-500 font-light">
            <Link href="/" className="hover:text-brand-blue-deep flex items-center gap-1">
              <Home className="w-3.5 h-3.5" />
            </Link>
            <ChevronRight className="w-3 h-3 text-gray-400" />
            <span className="text-brand-blue-deep font-semibold">Contact</span>
          </nav>
        </div>

        {/* ================= 3. CONTENU PRINCIPAL : COORDONNÉES & FORMULAIRE ================= */}
        <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 md:px-8 lg:px-page">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* ---------------- COLONNE GAUCHE : COORDONNÉES & RÉASSURANCE ---------------- */}
            <div className="lg:col-span-5 space-y-10 lg:sticky lg:top-32">
              
              <div className="space-y-4">
                <span className="text-xs font-serif font-bold tracking-widest text-brand-blue-deep uppercase">
                  ÉCHANGEONS SUR VOTRE PATRIMOINE
                </span>
                <div 
                  className="w-12 h-[2px]" 
                  style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
                />
                <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-brand-blue-deep uppercase">
                  Un accompagnement dédié
                </h2>
                <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed">
                  Que vous soyez entrepreneur, cadre dirigeant ou une famille souhaitant structurer son patrimoine, nos experts se tiennent à votre disposition pour une première étude confidentielle.
                </p>
              </div>

              {/* Coordonnées Directes */}
              <div className="space-y-4 pt-2">
                
                <a 
                  href="tel:+33626701882" 
                  className="flex items-center gap-4 p-5 rounded-none border border-gray-200 bg-[#F8F9FA] hover:border-brand-blue-deep transition-all group shadow-sm"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-blue-deep text-white flex items-center justify-center shrink-0 group-hover:bg-[#f1ca73] group-hover:text-brand-blue-deep transition-colors">
                    <Phone size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="text-[10px] font-serif font-bold uppercase tracking-widest text-gray-400 block">Ligne Directe</span>
                    <span className="text-base font-mono font-bold text-brand-blue-deep">06 26 70 18 82</span>
                  </div>
                </a>

                <a 
                  href="mailto:contact@hemere-capital.com" 
                  className="flex items-center gap-4 p-5 rounded-none border border-gray-200 bg-[#F8F9FA] hover:border-brand-blue-deep transition-all group shadow-sm"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-blue-deep text-white flex items-center justify-center shrink-0 group-hover:bg-[#f1ca73] group-hover:text-brand-blue-deep transition-colors">
                    <Mail size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="text-[10px] font-serif font-bold uppercase tracking-widest text-gray-400 block">Adresse e-mail</span>
                    <span className="text-xs sm:text-sm font-semibold text-brand-blue-deep">contact@hemere-capital.com</span>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-5 rounded-none border border-gray-200 bg-[#F8F9FA] shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-brand-blue-deep text-white flex items-center justify-center shrink-0">
                    <MapPin size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="text-[10px] font-serif font-bold uppercase tracking-widest text-gray-400 block">Siège Social</span>
                    <span className="text-xs sm:text-sm font-light text-gray-700">66 Avenue des Champs-Elysées, 75008 Paris</span>
                  </div>
                </div>

              </div>

              {/* Horaires et Disponibilité (Style Beige) */}
              <div className="p-6 bg-[#E8E2DC]/60 border border-gray-200 space-y-3">
                <h3 className="text-xs font-serif font-bold uppercase tracking-widest flex items-center gap-2 text-brand-blue-deep">
                  <Clock size={14} className="text-[#BF4F30]" /> Heures de Réception
                </h3>
                <p className="text-xs text-gray-700 font-light leading-relaxed">
                  Notre secrétariat téléphonique vous accueille du <strong>lundi au vendredi de 9h à 20h</strong>. Les rendez-vous physiques ou en visioconférence sont planifiés selon vos disponibilités.
                </p>
              </div>

              {/* Label Confidentialité / RGPD */}
              <div className="flex items-start gap-3 pt-2 text-xs text-gray-500 font-light leading-relaxed">
                <ShieldCheck size={20} className="text-brand-blue-deep shrink-0 mt-0.5" />
                <p>
                  Toutes les informations transmises via ce formulaire sont soumises au secret professionnel le plus strict et protégées au titre de la réglementation RGPD.
                </p>
              </div>

            </div>


            {/* ---------------- COLONNE DROITE : FORMULAIRE HAUT DE GAMME ---------------- */}
            <div className="lg:col-span-7 bg-[#F8F9FA] p-8 md:p-12 border border-gray-200 shadow-sm">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    onSubmit={handleSubmit} 
                    className="space-y-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="space-y-2 mb-6 border-b border-gray-200 pb-4">
                      <h2 className="text-xl sm:text-2xl font-serif font-semibold uppercase tracking-wide text-brand-blue-deep">
                        Demande d&apos;étude patrimoniale
                      </h2>
                      <p className="text-xs text-gray-600 font-light">
                        Veuillez remplir les champs ci-dessous pour être mis en relation avec l&apos;interlocuteur adapté.
                      </p>
                    </div>

                    {/* Choix du profil */}
                    <div className="space-y-2">
                      <label className="text-[11px] font-serif font-bold uppercase tracking-widest text-brand-blue-deep block">
                        Votre Profil Patrimonial *
                      </label>
                      <select
                        required
                        value={formData.profile}
                        onChange={(e) => setFormData({ ...formData, profile: e.target.value })}
                        className="w-full bg-white border border-gray-300 text-xs sm:text-sm rounded-none px-4 py-3.5 focus:outline-none focus:border-brand-blue-deep text-brand-blue-deep transition-all cursor-pointer"
                      >
                        <option value="" disabled>Sélectionnez votre situation...</option>
                        <option value="entrepreneur">Chef d&apos;entreprise / Entrepreneur</option>
                        <option value="cadre">Cadre Dirigeant / Profession Libérale</option>
                        <option value="famille">Particulier / Gestion Familiale</option>
                        <option value="institutionnel">Institutionnel / Holding</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Nom complet */}
                      <div className="space-y-2">
                        <label className="text-[11px] font-serif font-bold uppercase tracking-widest text-brand-blue-deep block">
                          Nom & Prénom *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="M. ou Mme..."
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-white border border-gray-300 text-xs sm:text-sm rounded-none px-4 py-3.5 focus:outline-none focus:border-brand-blue-deep text-brand-blue-deep transition-all"
                        />
                      </div>

                      {/* Téléphone */}
                      <div className="space-y-2">
                        <label className="text-[11px] font-serif font-bold uppercase tracking-widest text-brand-blue-deep block">
                          Numéro de téléphone *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="06 00 00 00 00"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-white border border-gray-300 text-xs sm:text-sm rounded-none px-4 py-3.5 focus:outline-none focus:border-brand-blue-deep text-brand-blue-deep transition-all font-mono"
                        />
                      </div>
                    </div>

                    {/* Adresse E-mail */}
                    <div className="space-y-2">
                      <label className="text-[11px] font-serif font-bold uppercase tracking-widest text-brand-blue-deep block">
                        Adresse E-mail *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="nom@exemple.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white border border-gray-300 text-xs sm:text-sm rounded-none px-4 py-3.5 focus:outline-none focus:border-brand-blue-deep text-brand-blue-deep transition-all"
                      />
                    </div>

                    {/* Message / Objectifs */}
                    <div className="space-y-2">
                      <label className="text-[11px] font-serif font-bold uppercase tracking-widest text-brand-blue-deep block">
                        Description sommaire de vos objectifs (Optionnel)
                      </label>
                      <textarea
                        rows={5}
                        placeholder="Ex: Optimisation fiscale, Transmission, Investissement immobilier..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-white border border-gray-300 text-xs sm:text-sm rounded-none px-4 py-3.5 focus:outline-none focus:border-brand-blue-deep text-brand-blue-deep transition-all resize-none leading-relaxed"
                      />
                    </div>

                    {/* Bouton de soumission */}
                    <button
                      type="submit"
                      className="w-full bg-brand-blue-deep text-white text-xs font-serif font-semibold uppercase tracking-widest py-4 px-6 rounded-none hover:bg-brand-blue-main transition-colors flex items-center justify-center gap-3 group mt-6 shadow-md"
                    >
                      <span>Demander un rappel prioritaire</span>
                      <ArrowRight size={14} className="text-[#f1ca73] transition-transform group-hover:translate-x-1" />
                    </button>
                  </motion.form>
                ) : (
                  /* Écran de succès post-envoi */
                  <motion.div 
                    className="py-16 text-center space-y-6"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="w-16 h-16 bg-brand-blue-deep text-[#f1ca73] rounded-full flex items-center justify-center mx-auto mb-2 shadow-md">
                      <CheckCircle2 size={32} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-2xl font-serif font-semibold text-brand-blue-deep uppercase">
                      Demande enregistrée
                    </h3>
                    <p className="text-sm text-gray-600 font-light max-w-sm mx-auto leading-relaxed">
                      Merci M./Mme <strong>{formData.name}</strong>. Un conseiller spécialisé du cabinet HÉMÉRÉ CAPITAL prendra contact avec vous par téléphone sous 24h ouvrées.
                    </p>
                    <button
                      onClick={() => { setIsSubmitted(false); setFormData({ name: "", email: "", phone: "", profile: "", message: "" }); }}
                      className="text-xs font-serif font-bold uppercase tracking-widest text-brand-blue-deep hover:underline pt-4 block mx-auto"
                    >
                      Faire une nouvelle demande
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>

        </section>

      </main>
      <Footer />
    </PageTransition>
  );
}