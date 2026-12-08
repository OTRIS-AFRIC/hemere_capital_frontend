import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { ContactForm } from "@/components/site/ContactForm";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nous contacter | HEMERE CAPITAL",
  description: "Échangeons sur votre situation : un premier entretien sans engagement et sans frais.",
};

const NEXT_STEPS = [
  "Nous revenons vers vous pour fixer la date et le format du premier rendez-vous.",
  "Un premier entretien, pour comprendre votre situation et vos objectifs et vous présenter notre méthode de travail et notre mode de rémunération.",
  "Ce premier entretien est sans engagement et sans frais.",
  "Une proposition d'accompagnement, si nous pouvons vous être utiles, avant tout engagement de votre part.",
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Nous contacter" title="Échangeons sur votre situation" crumbs={[{ name: "Nous contacter" }]} />
      <section className="px-4 py-20 md:px-8 lg:px-page">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <aside className="space-y-10 lg:col-span-5">
            <div className="rounded-3xl bg-brand-blue-deep p-8 text-white">
              <h2 className="text-lg font-semibold">Ce qui se passe ensuite</h2>
              <ol className="mt-6 space-y-5">
                {NEXT_STEPS.map((s, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="font-accent text-2xl text-brand-yellow">{i + 1}</span>
                    <span className="text-sm leading-relaxed text-white/75">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="space-y-4 rounded-3xl border border-brand-blue-light/25 p-8 text-brand-blue-main">
              <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-brand-yellow-dark" /> {CONTACT.address}</p>
              <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-brand-yellow-dark" /> <a href={CONTACT.phoneHref} className="hover:underline">{CONTACT.phone}</a></p>
              <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-brand-yellow-dark" /> <a href={`mailto:${CONTACT.email}`} className="hover:underline">{CONTACT.email}</a></p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
