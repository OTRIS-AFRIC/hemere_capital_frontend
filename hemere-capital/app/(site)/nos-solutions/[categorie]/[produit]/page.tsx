import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { DetailContent, Prose } from "@/components/site/DetailContent";
import { content, getCategory, getProduct, PAGE_IMAGES } from "@/lib/site";

type Props = { params: Promise<{ categorie: string; produit: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return content.solutions.flatMap((c) => c.products.map((p) => ({ categorie: c.slug, produit: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categorie, produit } = await params;
  const p = getProduct(categorie, produit);
  return p ? { title: `${p.name} | HEMERE CAPITAL`, description: p.title } : {};
}

export default async function ProductPage({ params }: Props) {
  const { categorie, produit } = await params;
  const cat = getCategory(categorie);
  const page = getProduct(categorie, produit);
  if (!cat || !page) notFound();

  const others = cat.products.filter((p) => p.slug !== page.slug);

  return (
    <>
      <PageHero
        eyebrow={page.name}
        title={page.title ?? page.name}
        image={PAGE_IMAGES[page.slug]}
        crumbs={[
          { name: "Nos solutions", href: "/nos-solutions" },
          { name: cat.name, href: `/nos-solutions/${cat.slug}` },
          { name: page.name },
        ]}
      />
      <Prose>
        <DetailContent page={page} />
        <nav className="mt-20 border-t border-brand-blue-light/25 pt-10" aria-label={`Autres solutions : ${cat.name}`}>
          <Link href={`/nos-solutions/${cat.slug}`} className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue-deep hover:text-brand-yellow-dark">
            <ArrowLeft className="h-4 w-4" /> {cat.name}
          </Link>
          <div className="flex flex-wrap gap-2">
            {others.map((o) => (
              <Link key={o.slug} href={`/nos-solutions/${cat.slug}/${o.slug}`} className="rounded-full border border-brand-blue-light/40 px-4 py-2 text-sm text-brand-blue-main hover:border-brand-yellow-dark hover:text-brand-blue-deep">
                {o.name}
              </Link>
            ))}
          </div>
        </nav>
      </Prose>
      <CtaBand />
    </>
  );
}
