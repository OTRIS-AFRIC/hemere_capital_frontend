import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { SectionTitle } from "@/components/site/DetailContent";
import { ProductIndex } from "@/components/site/ProductIndex";
import { FadeIn } from "@/components/motion/FadeIn";
import { CATEGORY_IMAGES, content, getCategory, PAGE_IMAGES } from "@/lib/site";
import { cn } from "@/lib/utils";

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

  const cover = CATEGORY_IMAGES[cat.slug];
  const items = cat.cards.map((card, i) => ({
    href: `/nos-solutions/${cat.slug}/${card.slug}`,
    name: card.label ?? cat.products[i].name,
    text: card.text,
    image: PAGE_IMAGES[card.slug] ?? cover,
  }));

  return (
    <>
      <PageHero
        eyebrow={cat.name}
        title={cat.title}
        image={cover}
        crumbs={[{ name: "Nos solutions", href: "/nos-solutions" }, { name: cat.name }]}
      />

      <section className="bg-white px-4 py-20 md:px-8 lg:px-page lg:py-28">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="grid gap-8 lg:grid-cols-12">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-blue-muted lg:col-span-3 lg:pt-3">
              En bref
            </p>
            <p className="text-lg leading-relaxed text-brand-blue-deep sm:text-xl lg:col-span-9 lg:text-[1.65rem] lg:leading-[1.55]">{cat.intro}</p>
          </FadeIn>

          <div className="mt-24 flex items-end justify-between gap-6">
            <h2 className="text-3xl font-semibold tracking-tight text-brand-blue-deep lg:text-[2.6rem]">
              Notre <span className="font-accent font-normal italic text-brand-blue-muted">sélection</span>
            </h2>
            <span className="hidden font-accent text-lg text-brand-blue-muted sm:block">{items.length} solutions</span>
          </div>
          <div className="mt-10">
            <ProductIndex items={items} />
          </div>
        </div>
      </section>

      {(cat.access || cat.warning) && (
        <section className="bg-brand-cream px-4 py-20 md:px-8 lg:px-page lg:py-24">
          <div className={cn("mx-auto grid max-w-7xl gap-8", cat.access && cat.warning && "lg:grid-cols-2")}>
            {cat.access && (
              <FadeIn className="rounded-[1.75rem] bg-white p-8 lg:p-10">
                <SectionTitle>Comment y accéder ?</SectionTitle>
                <p className="leading-relaxed text-brand-blue-main">{cat.access}</p>
              </FadeIn>
            )}
            {cat.warning && (
              <FadeIn delay={0.1} className="rounded-[1.75rem] bg-brand-blue-deep p-8 lg:p-10">
                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand-yellow">
                  <AlertTriangle className="h-4 w-4" /> Avertissement
                </p>
                <p className="mt-5 text-sm leading-relaxed text-white/75">{cat.warning}</p>
              </FadeIn>
            )}
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
