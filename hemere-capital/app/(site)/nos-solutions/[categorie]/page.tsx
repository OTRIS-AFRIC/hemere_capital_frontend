import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { Prose, SectionTitle, Warning } from "@/components/site/DetailContent";
import { FadeIn } from "@/components/motion/FadeIn";
import { content, getCategory } from "@/lib/site";

type Props = { params: Promise<{ categorie: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return content.solutions.map((c) => ({ categorie: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = getCategory((await params).categorie);
  return cat ? { title: `${cat.name} | HEMERE CAPITAL`, description: cat.title } : {};
}

export default async function CategoryPage({ params }: Props) {
  const cat = getCategory((await params).categorie);
  if (!cat) notFound();

  return (
    <>
      <PageHero eyebrow={cat.name} title={cat.title} crumbs={[{ name: "Nos solutions", href: "/nos-solutions" }, { name: cat.name }]} />
      <Prose className="pb-0 lg:pb-0">
        <p className="text-lg leading-relaxed text-brand-blue-deep lg:text-xl">{cat.intro}</p>
      </Prose>

      <section className="px-4 py-16 md:px-8 lg:px-page">
        <div className="mx-auto max-w-7xl">
          <SectionTitle>Notre sélection</SectionTitle>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cat.cards.map((card, i) => (
              <FadeIn key={card.slug} delay={i * 0.04}>
                <Link
                  href={`/nos-solutions/${cat.slug}/${card.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-brand-blue-light/25 bg-white p-7 transition-all hover:-translate-y-1 hover:border-brand-yellow-dark hover:shadow-xl"
                >
                  <h3 className="text-lg font-semibold text-brand-blue-deep">{card.label ?? cat.products[i].name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-blue-main first-letter:uppercase">{card.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue-deep">
                    Découvrir <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <Prose className="pt-0 lg:pt-0">
        <div className="space-y-8">
          {cat.access && (
            <div>
              <SectionTitle>Comment y accéder ?</SectionTitle>
              <p className="leading-relaxed text-brand-blue-main">{cat.access}</p>
            </div>
          )}
          {cat.warning && <Warning title="Avertissement" text={cat.warning} />}
        </div>
      </Prose>
      <CtaBand />
    </>
  );
}
