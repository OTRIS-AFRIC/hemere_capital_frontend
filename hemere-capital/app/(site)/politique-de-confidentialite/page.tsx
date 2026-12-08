import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { DetailContent, Prose } from "@/components/site/DetailContent";
import { ManageCookiesButton } from "@/components/site/CookieBanner";
import { content } from "@/lib/site";

export const metadata: Metadata = { title: "Politique de confidentialité & Cookies | HEMERE CAPITAL" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Politique de confidentialité" crumbs={[{ name: "Politique de confidentialité & Cookies" }]} />
      <Prose>
        <DetailContent page={content.confidentialite} />
        <h2 id="cookies" className="mt-24 mb-10 scroll-mt-32 text-3xl font-bold text-brand-blue-deep">Gestion des cookies</h2>
        <DetailContent page={content.cookies} />
        <ManageCookiesButton className="mt-10 rounded-xl bg-brand-blue-deep px-6 py-3 text-sm font-semibold text-white hover:bg-brand-blue-main" />
      </Prose>
    </>
  );
}
