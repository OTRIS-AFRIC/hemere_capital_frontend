import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { DetailContent, Prose } from "@/components/site/DetailContent";
import { content, getObjectif, PAGE_IMAGES } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return content.objectifs.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getObjectif((await params).slug);
  return page ? { title: `${page.name} | HEMERE CAPITAL`, description: page.tagline } : {};
}

export default async function ObjectifPage({ params }: Props) {
  const { slug } = await params;
  const page = getObjectif(slug);
  if (!page) notFound();

  return (
    <>
      <PageHero
        eyebrow="Vos objectifs"
        title={page.name}
        tagline={page.tagline}
        image={PAGE_IMAGES[page.slug]}
        crumbs={[{ name: "Vos objectifs", href: "/vos-objectifs" }, { name: page.name }]}
      />
      <Prose>
        <DetailContent page={page} />
        <nav className="mt-20 border-t border-brand-blue-light/25 pt-10" aria-label="Autres objectifs">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-blue-muted">Vos autres objectifs</p>
          <div className="flex flex-wrap gap-2">
            {content.objectifs.filter((o) => o.slug !== slug).map((o) => (
              <Link key={o.slug} href={`/vos-objectifs/${o.slug}`} className="rounded-full border border-brand-blue-light/40 px-4 py-2 text-sm text-brand-blue-main hover:border-brand-yellow-dark hover:text-brand-blue-deep">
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
