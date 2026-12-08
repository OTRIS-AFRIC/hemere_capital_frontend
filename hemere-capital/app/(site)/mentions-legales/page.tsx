import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { DetailContent, Prose } from "@/components/site/DetailContent";
import { content } from "@/lib/site";

export const metadata: Metadata = { title: "Mentions légales | HEMERE CAPITAL" };

export default function LegalPage() {
  const page = { ...content.mentions, warning: undefined };
  return (
    <>
      <PageHero title="Mentions légales" crumbs={[{ name: "Mentions légales" }]} />
      <Prose>
        <DetailContent page={page} />
        {content.mentions.warning && (
          <p className="mt-14 border-t border-brand-blue-light/25 pt-8 text-sm leading-relaxed text-brand-blue-muted">
            <strong>Avertissement :</strong> {content.mentions.warning}
          </p>
        )}
      </Prose>
    </>
  );
}
