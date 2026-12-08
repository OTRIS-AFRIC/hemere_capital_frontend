import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { DetailContent, Prose } from "@/components/site/DetailContent";
import { FOCUS_PAGES, getFocus } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return FOCUS_PAGES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const focus = getFocus((await params).slug);
  return focus ? { title: `${focus.name} | HEMERE CAPITAL`, description: focus.data.tagline } : {};
}

export default async function FocusPage({ params }: Props) {
  const focus = getFocus((await params).slug);
  if (!focus) notFound();

  return (
    <>
      <PageHero
        eyebrow="Page focus"
        title={focus.name}
        tagline={focus.data.tagline}
        crumbs={[{ name: "Nos expertises", href: "/nos-expertises" }, { name: focus.name }]}
      />
      <Prose>
        <DetailContent page={focus.data} />
      </Prose>
      <CtaBand />
    </>
  );
}
