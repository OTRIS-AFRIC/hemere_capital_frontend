import type { Metadata } from "next";
import { FileText, LineChart, Lock, MessageSquare } from "lucide-react";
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
      <PageHero eyebrow="Espace client" title="Votre espace client" crumbs={[{ name: "Espace client" }]} />
      <section className="px-4 py-20 md:px-8 lg:px-page">
        <div className="mx-auto max-w-4xl">
          <p className="text-lg leading-relaxed text-brand-blue-deep lg:text-xl">
            Retrouvez à tout moment, dans un espace sécurisé, les documents liés à votre accompagnement : rapports, lettres de
            mission, comptes rendus de rendez-vous et pièces échangées avec votre conseiller.
          </p>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.text} className="rounded-2xl border border-brand-blue-light/25 p-6">
                <f.icon className="mb-4 h-7 w-7 text-brand-yellow-dark" />
                <p className="text-sm leading-relaxed text-brand-blue-main">{f.text}</p>
              </div>
            ))}
          </div>
          <a
            href={CONTACT.clientSpaceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 inline-flex items-center gap-3 rounded-xl bg-brand-blue-deep px-10 py-4 font-semibold text-white hover:bg-brand-blue-main"
          >
            <Lock className="h-4 w-4" /> Se connecter
          </a>
          <p className="mt-8 text-brand-blue-main">
            Vous n&apos;avez pas encore vos identifiants ? Ils vous sont transmis par votre conseiller à l&apos;ouverture de votre
            espace. Pour toute question d&apos;accès, écrivez-nous à{" "}
            <a href={`mailto:${CONTACT.email}`} className="underline">{CONTACT.email}</a>.
          </p>
          <p className="mt-6 rounded-xl bg-brand-yellow/15 p-4 text-sm text-brand-blue-main">
            L&apos;accès est strictement personnel. HEMERE CAPITAL ne vous demandera jamais vos identifiants par e-mail ou par téléphone.
          </p>
        </div>
      </section>
    </>
  );
}
