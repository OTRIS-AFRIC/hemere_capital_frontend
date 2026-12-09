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
      <PageHero
        eyebrow="Nous contacter"
        title="Échangeons sur votre situation"
        tagline="Un premier entretien, sans engagement et sans frais."
        crumbs={[{ name: "Nous contacter" }]}
      />
      <section className="bg-brand-cream px-3 pb-20 sm:px-4 md:px-8 lg:px-page lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-12">
          {/* Formulaire */}
          <div className="rounded-[2rem] bg-white p-6 sm:p-10 lg:col-span-7 lg:rounded-[2.5rem] lg:p-12">
            <h2 className="mb-8 text-2xl font-semibold tracking-tight text-brand-blue-deep lg:text-3xl">
              Écrivez-<span className="font-accent font-normal italic text-brand-blue-muted">nous</span>
            </h2>
            <ContactForm />
          </div>

          <aside className="flex flex-col gap-4 lg:col-span-5">
            {/* Étapes suivantes */}
            <div className="rounded-[2rem] bg-brand-blue-deep p-8 text-white lg:rounded-[2.5rem] lg:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-yellow">Ce qui se passe ensuite</p>
              <ol className="relative mt-8">
                <span className="absolute top-3 bottom-3 left-[1.15rem] w-px bg-brand-yellow/40" aria-hidden />
                {NEXT_STEPS.map((s, i) => (
                  <li key={i} className="relative pb-6 pl-14 last:pb-0">
                    <span className="absolute top-0 left-0 flex h-[2.3rem] w-[2.3rem] items-center justify-center rounded-full border border-brand-yellow bg-brand-blue-deep font-accent text-brand-yellow">
                      {i + 1}
                    </span>
                    <span className="block pt-1.5 text-sm leading-relaxed text-white/75">{s}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Coordonnées */}
            <div className="flex-1 rounded-[2rem] bg-white p-8 lg:rounded-[2.5rem] lg:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-blue-muted">Nous joindre</p>
              <ul className="mt-6 divide-y divide-brand-blue-deep/10">
                {[
                  { icon: Phone, label: CONTACT.phone, href: CONTACT.phoneHref },
                  { icon: Mail, label: CONTACT.email, href: `mailto:${CONTACT.email}` },
                  { icon: MapPin, label: CONTACT.address },
                ].map(({ icon: Icon, label, href }) => {
                  const inner = (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-cream text-brand-yellow-dark transition-colors group-hover:bg-brand-yellow group-hover:text-brand-blue-deep">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="break-all text-brand-blue-deep sm:break-normal">{label}</span>
                    </>
                  );
                  return (
                    <li key={label}>
                      {href ? (
                        <a href={href} className="group flex items-center gap-4 py-4">{inner}</a>
                      ) : (
                        <p className="flex items-center gap-4 py-4">{inner}</p>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
