import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { DetailLayout } from "@/components/site/DetailContent";
import { content } from "@/lib/site";

export const metadata: Metadata = { title: "Mentions légales | HEMERE CAPITAL" };

export default function LegalPage() {
  const page = { ...content.mentions, warning: undefined };
  return (
    <>
      <PageHero title="Mentions légales" crumbs={[{ name: "Mentions légales" }]} />
      <DetailLayout page={page}>
        {content.mentions.warning && (
          <p className="mt-16 rounded-[1.75rem] bg-brand-cream p-7 text-sm leading-relaxed text-brand-blue-main">
            <strong>Avertissement :</strong> {content.mentions.warning}
          </p>
        )}
      </DetailLayout>
    </>
  );
}
