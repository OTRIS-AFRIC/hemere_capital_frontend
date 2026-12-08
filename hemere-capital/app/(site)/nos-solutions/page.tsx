import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { content } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nos solutions | HEMERE CAPITAL",
  description: "Placements financiers, immobilier, non coté et private equity, protection et prévoyance.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero eyebrow="Nos solutions" title="Des solutions sélectionnées au service de votre stratégie" crumbs={[{ name: "Nos solutions" }]} />
      <section className="px-4 py-24 md:px-8 lg:px-page">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          {content.solutions.map((c) => (
            <div key={c.slug} className="flex flex-col rounded-3xl border border-brand-blue-light/25 p-8 lg:p-10">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-blue-muted">{c.name}</span>
              <h2 className="mt-3 text-2xl font-bold text-brand-blue-deep">{c.title}</h2>
              <ul className="mt-6 flex flex-1 flex-wrap content-start gap-2">
                {c.products.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/nos-solutions/${c.slug}/${p.slug}`} className="inline-block rounded-full bg-brand-blue-deep/[0.05] px-4 py-2 text-sm text-brand-blue-main hover:bg-brand-yellow/40 hover:text-brand-blue-deep">
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={`/nos-solutions/${c.slug}`} className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-blue-deep hover:text-brand-yellow-dark">
                Découvrir <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
