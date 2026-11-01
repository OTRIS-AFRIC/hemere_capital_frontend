"use client";

import React from "react";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#F8F9FA] text-brand-blue-deep pt-16 md:pt-24 pb-12 px-4 md:px-8 lg:px-page border-t border-gray-200">
      <div className="max-w-7xl mx-auto space-y-16">

        {/* ================= SECTION 1 : LOGO & COLONNES DE NAVIGATION PRINCIPALES ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <span className="text-2xl sm:text-3xl font-serif font-bold tracking-wider uppercase text-brand-blue-deep">
                HÉMÉRÉ CAPITAL
              </span>
              <span className="text-[10px] text-gray-500 block tracking-widest uppercase mt-1">
                Conseil en Gestion de Patrimoine & Ingénierie Financière
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed max-w-sm">
              Accompagnement sur-mesure pour les dirigeants, familles et investisseurs privés dans la structuration, l&apos;optimisation et la transmission de leur patrimoine.
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Navigation : Nous connaître */}
            <div className="space-y-4">
              <h3 className="text-xs font-serif font-bold tracking-widest text-brand-blue-deep uppercase border-b border-gray-200 pb-2">
                Nous connaître
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-600 font-light">
                <li>
                  <Link href="/notre-demarche" className="hover:text-brand-blue-deep hover:underline transition-colors">
                    Notre Démarche
                  </Link>
                </li>
                <li>
                  <Link href="/qui-sommes-nous" className="hover:text-brand-blue-deep hover:underline transition-colors">
                    L&apos;Équipe
                  </Link>
                </li>
                <li>
                  <Link href="/reglementation" className="hover:text-brand-blue-deep hover:underline transition-colors">
                    Accréditations & Engagements
                  </Link>
                </li>
              </ul>
            </div>

            {/* Navigation : Vos Besoins */}
            <div className="space-y-4">
              <h3 className="text-xs font-serif font-bold tracking-widest text-brand-blue-deep uppercase border-b border-gray-200 pb-2">
                Vos Besoins
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-600 font-light">
                <li>
                  <Link href="/services/votre-patrimoine" className="hover:text-brand-blue-deep hover:underline transition-colors">
                    Votre Patrimoine
                  </Link>
                </li>
                <li>
                  <Link href="/services/votre-fiscalite" className="hover:text-brand-blue-deep hover:underline transition-colors">
                    Votre Fiscalité
                  </Link>
                </li>
                <li>
                  <Link href="/services/votre-retraite" className="hover:text-brand-blue-deep hover:underline transition-colors">
                    Votre Retraite
                  </Link>
                </li>
                <li>
                  <Link href="/services/transmission" className="hover:text-brand-blue-deep hover:underline transition-colors">
                    Transmission
                  </Link>
                </li>
              </ul>
            </div>

            {/* Navigation : Solutions */}
            <div className="space-y-4 col-span-2 sm:col-span-1">
              <h3 className="text-xs font-serif font-bold tracking-widest text-brand-blue-deep uppercase border-b border-gray-200 pb-2">
                Nos Solutions
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-600 font-light">
                <li>
                  <Link href="/solutions" className="hover:text-brand-blue-deep hover:underline transition-colors">
                    Conseil & Ingénierie
                  </Link>
                </li>
                <li>
                  <Link href="/solutions" className="hover:text-brand-blue-deep hover:underline transition-colors">
                    Placements Financiers
                  </Link>
                </li>
                <li>
                  <Link href="/solutions" className="hover:text-brand-blue-deep hover:underline transition-colors">
                    Placements Immobiliers
                  </Link>
                </li>
                <li>
                  <Link href="/solutions" className="hover:text-brand-blue-deep hover:underline transition-colors">
                    Private Equity
                  </Link>
                </li>
              </ul>
            </div>
          </div>

        </div>

        <Separator className="bg-gray-200" />

        {/* ================= SECTION 2 : IMPLANTATIONS & NEWSLETTER / CONTACT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          {/* Coordonnées Siège & Contact */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-xs font-serif font-bold tracking-widest text-brand-blue-deep uppercase">
              NOUS TROUVER & NOUS CONTACTER
            </h3>
            <div
              className="w-12 h-[2px] my-2"
              style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 text-xs sm:text-sm text-gray-700 font-light">
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-brand-blue-deep shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-brand-blue-deep">Siège Social</span>
                    <span>66 Avenue des Champs-Elysées<br />75008 Paris</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-brand-blue-deep shrink-0" />
                  <span>06 26 70 18 82</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-brand-blue-deep shrink-0" />
                  <a href="mailto:contact@hemere-capital.com" className="hover:underline">
                    contact@hemere-capital.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Formulaire Inscription Publications (Newsletter Style Laplace) */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-8 border border-gray-200 shadow-sm space-y-4">
            <h3 className="text-xs sm:text-sm font-serif font-bold tracking-widest text-brand-blue-deep uppercase">
              RECEVOIR NOS PUBLICATIONS PATRIMONIALES
            </h3>
            <p className="text-xs text-gray-600 font-light">
              Abonnez-vous à notre lettre d&apos;information pour suivre l&apos;actualité fiscale, financière et patrimoniale.
            </p>

            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 pt-2">
              <input
                type="email"
                placeholder="Votre adresse e-mail *"
                required
                className="flex-1 px-4 py-3 text-xs bg-gray-50 border border-gray-300 focus:outline-none focus:border-brand-blue-deep text-brand-blue-deep"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-brand-blue-deep text-white text-xs font-serif uppercase tracking-widest hover:bg-brand-blue-main transition-colors flex items-center justify-center gap-2 shrink-0"
              >
                <span>S&apos;INSCRIRE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

        <Separator className="bg-gray-200" />

        {/* ================= SECTION 3 : MENTIONS RÉGLEMENTAIRES (DISCRETS ET CONFORMES) ================= */}
        <div className="grid md:grid-cols-3 gap-8 text-gray-500 text-[11px] leading-relaxed font-light">

          <div className="space-y-2">
            <h4 className="text-brand-blue-deep font-serif font-bold uppercase tracking-wider text-[11px]">
              Identité Juridique
            </h4>
            <p>
              <strong className="text-gray-700">HÉMÉRÉ CAPITAL</strong> - MARKETING & FINANCIAL ADVICE
            </p>
            <p>SAS au capital social de 10 000 € - RCS de Paris n° 938 743 234</p>
            <p>66 Avenue des Champs-Elysées, 75008 Paris</p>
          </div>

          <div className="space-y-2">
            <h4 className="text-brand-blue-deep font-serif font-bold uppercase tracking-wider text-[11px]">
              Autorités de Tutelle
            </h4>
            <p>Immatriculé à l&apos;ORIAS sous le n° 25002145 (www.orias.fr).</p>
            <p>Conseil en Investissements Financiers (CIF) n° F000624, adhérent de la CNCGP, association agréée par l&apos;AMF.</p>
            <p>Courtier en assurance (COA) soumis au contrôle de l&apos;ACPR.</p>
          </div>

          <div className="space-y-2">
            <h4 className="text-brand-blue-deep font-serif font-bold uppercase tracking-wider text-[11px]">
              Cartes & Garanties
            </h4>
            <p>Carte professionnelle Immobilier n° CPI 7501 2025 000 000 156 délivrée par la CCI de Paris Île-de-France.</p>
            <p>RCP et Garantie Financière souscrites auprès de MMA IARD (Police n° 118.263.166).</p>
          </div>

        </div>

        {/* ================= SECTION 4 : COPYRIGHT & LIENS LÉGAUX ================= */}
        <div className="pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] tracking-wider uppercase text-gray-500 font-serif">
          <div>
            © {new Date().getFullYear()} HÉMÉRÉ CAPITAL. Tous droits réservés.
          </div>
          <div className="flex space-x-6">
            <Link href="/mentions-legales" className="hover:text-brand-blue-deep transition-colors">
              Mentions légales
            </Link>
            <Link href="/politique-rgpd" className="hover:text-brand-blue-deep transition-colors">
              Politique de confidentialité
            </Link>
            <Link href="/cookies" className="hover:text-brand-blue-deep transition-colors">
              Cookies
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}