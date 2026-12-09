import type { Metadata } from "next";
import { ArrowUpRight, FileText, LineChart, Lock, MessageSquare, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Espace client | HEMERE CAPITAL",
  description: "Accédez à votre espace sécurisé : documents, synthèse patrimoniale et échanges confidentiels.",
};

const FEATURES = [
  { icon: FileText, text: "Consulter vos documents et en déposer de nouveaux" },
  { icon: LineChart, text: "Suivre la synthèse de votre patrimoine" },
  { icon: MessageSquare, text: "Échanger de façon confidentielle avec le cabinet" },
];

export default function ClientSpacePage() {
  return (
    <>
      <PageHero eyebrow="Espace client" title="Votre espace client" tagline="Vos documents et votre patrimoine, réunis en un lieu sécurisé." crumbs={[{ name: "Espace client" }]} />
      <section className="bg-brand-cream px-3 pb-20 sm:px-4 md:px-8 lg:px-page lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-12">
          {/* Connexion */}
          <div className="flex flex-col justify-between rounded-[2rem] bg-brand-blue-deep p-8 text-white sm:p-10 lg:col-span-5 lg:rounded-[2.5rem] lg:p-12">
            <div>
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-yellow text-brand-blue-deep">
                <Lock className="h-6 w-6" />
              </span>
              <h2 className="mt-8 text-3xl font-semibold tracking-tight">
                Accès <span className="font-accent font-normal italic text-brand-yellow">sécurisé</span>
              </h2>
              <p className="mt-4 leading-relaxed text-white/70">
                Retrouvez à tout moment les documents liés à votre accompagnement : rapports, lettres de mission, comptes rendus
                de rendez-vous et pièces échangées avec votre conseiller.
              </p>
            </div>
            <a
              href={CONTACT.clientSpaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-brand-yellow py-2 pl-7 pr-2 font-semibold text-brand-blue-deep"
            >
              Se connecter
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue-deep text-white transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-7">
            {/* Fonctionnalités */}
            <ul className="grid gap-4 sm:grid-cols-3">
              {FEATURES.map((f, i) => (
                <li key={f.text} className="rounded-[2rem] bg-white p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-cream text-brand-yellow-dark">
                      <f.icon className="h-5 w-5" />
                    </span>
                    <span className="font-accent text-2xl text-brand-blue-deep/20">0{i + 1}</span>
                  </div>
                  <p className="mt-8 leading-relaxed text-brand-blue-deep">{f.text}</p>
                </li>
              ))}
            </ul>

            {/* Aide */}
            <div className="flex-1 rounded-[2rem] bg-white p-8 lg:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-blue-muted">Première connexion</p>
              <p className="mt-4 leading-relaxed text-brand-blue-main">
                Vous n&apos;avez pas encore vos identifiants ? Ils vous sont transmis par votre conseiller à l&apos;ouverture de votre
                espace. Pour toute question d&apos;accès, écrivez-nous à{" "}
                <a href={`mailto:${CONTACT.email}`} className="font-medium text-brand-blue-deep underline underline-offset-2">{CONTACT.email}</a>.
              </p>
              <p className="mt-6 flex gap-3 rounded-2xl bg-brand-cream p-5 text-sm leading-relaxed text-brand-blue-main">
                <ShieldCheck className="h-5 w-5 shrink-0 text-brand-yellow-dark" />
                L&apos;accès est strictement personnel. HEMERE CAPITAL ne vous demandera jamais vos identifiants par e-mail ou par téléphone.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
