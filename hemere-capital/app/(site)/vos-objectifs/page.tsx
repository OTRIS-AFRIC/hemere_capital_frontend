import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { content } from "@/lib/site";

export const metadata: Metadata = {
  title: "Vos objectifs | HEMERE CAPITAL",
  description: "Notre engagement patrimonial pour transformer vos objectifs en réalité.",
};

export default function ObjectifsPage() {
  return (
    <>
      <PageHero
        eyebrow="Vos objectifs"
        title="Notre engagement patrimonial pour transformer vos objectifs en réalité."
        crumbs={[{ name: "Vos objectifs" }]}
      />
      <section className="px-4 py-24 md:px-8 lg:px-page">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {content.objectifs.map((o) => (
            <Link
              key={o.slug}
              href={`/vos-objectifs/${o.slug}`}
              className="group flex flex-col rounded-2xl border border-brand-blue-light/25 p-8 transition-all hover:-translate-y-1 hover:border-brand-yellow-dark hover:shadow-xl"
            >
              <h2 className="text-xl font-semibold text-brand-blue-deep">{o.name}</h2>
              <p className="mt-4 flex-1 font-accent text-lg leading-relaxed text-brand-blue-muted">{o.tagline}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue-deep">
                Découvrir <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
