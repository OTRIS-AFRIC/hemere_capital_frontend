"use client";

import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-brand-blue-deep text-white pt-24 pb-12 px-page border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-20">

        {/* RGPD Section */}
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <span className="text-brand-yellow font-bold tracking-[0.3em] uppercase text-[10px] block mb-6">
              RGPD
            </span>
          </div>
          <div className="lg:col-span-8">
            <p className="text-xl lg:text-2xl text-white/80 leading-relaxed font-light italic font-accent">
              "Les informations transmises sont destinées exclusivement à notre mise en relation.
              Elles ne seront jamais utilisées dans un autre contexte. Vous disposez d'un droit d'accès
              et de rectification que vous pouvez exercer en me contactant directement."
            </p>
          </div>
        </div>

        <Separator className="bg-white/5" />

        {/* Detailed Legal Info - Modern Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16 text-white/40 text-xs leading-relaxed">

          {/* Identity & Contact */}
          <div className="space-y-4">
            <h4 className="text-white/60 font-bold uppercase tracking-widest mb-6">Identité & Siège</h4>
            <p>
              <span className="text-white/80 font-bold">HEMERE CAPITAL</span> — SAS au capital social de 10 000 €
            </p>
            <p>RCS de Paris n° 938 743 234</p>
            <p>66 Avenue des Champs-Elysées, 75008 Paris</p>
            <p className="pt-2">
              <span className="text-brand-yellow/60">Tél :</span> 07 60 55 64 38
              <br />
              <span className="text-brand-yellow/60">Email :</span> contact@hemere-capital.fr
            </p>
          </div>

          {/* Accreditations */}
          <div className="space-y-4">
            <h4 className="text-white/60 font-bold uppercase tracking-widest mb-6">Agréments</h4>
            <p>
              Enregistré à l'ORIAS sous le <span className="text-white/80">n° 25002145</span> (www.orias.fr)
            </p>
            <p>
              Qualité de <span className="italic">Conseil en investissement financier</span> adhérent de la Chambre Nationale des Conseils en Gestion de Patrimoine (association agréée par l'AMF).
            </p>
            <p>
              Qualité de <span className="italic">Courtier d'assurance ou de réassurance</span> adhérent de la même chambre (association agréée par l'ACPR).
            </p>
          </div>

          {/* Insurance & Cards */}
          <div className="space-y-4">
            <h4 className="text-white/60 font-bold uppercase tracking-widest mb-6">Garanties & Cartes</h4>
            <p>
              Intermédiaire en opérations de banque et services de paiement (MIOBSP) adhérent à la CNCGP.
            </p>
            <p>
              Transaction immobilière sur immeubles et fonds de commerce — Titulaire de la <span className="text-white/80">carte professionnelle n° CPI 7501 2025 000 000 156</span> délivrée par la CCI de Paris Ile de France.
            </p>
            <p>
              Garantie financière et Assurance de Responsabilité Civile Professionnelle conformes au Code des Assurances auprès de <span className="italic">MMA IARD Assurances Mutuelles</span> (police n° 118.263.166).
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[12px] uppercase font-bold">
          <div className="flex items-center text-brand-yellow">
            <span className="mr-4">© {new Date().getFullYear()} HEMERE CAPITAL</span>
          </div>
          <div className="flex space-x-10 text-white/30">
            <Link href="#" className="hover:text-brand-yellow transition-colors">Mentions légales</Link>
            <Link href="#" className="hover:text-brand-yellow transition-colors">Politique RGPD</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
