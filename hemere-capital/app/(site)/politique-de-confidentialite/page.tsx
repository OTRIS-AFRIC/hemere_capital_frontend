import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { DetailContent, DetailLayout } from "@/components/site/DetailContent";
import { ManageCookiesButton } from "@/components/site/CookieBanner";
import { content } from "@/lib/site";

export const metadata: Metadata = { title: "Politique de confidentialité & Cookies | HEMERE CAPITAL" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Politique de confidentialité" crumbs={[{ name: "Politique de confidentialité & Cookies" }]} />
      <DetailLayout page={content.confidentialite}>
        <h2 id="cookies" className="mt-24 mb-10 scroll-mt-32 border-t border-brand-blue-deep/10 pt-16 text-3xl font-semibold tracking-tight text-brand-blue-deep lg:text-[2.4rem]">Gestion des cookies</h2>
        <DetailContent page={content.cookies} />
        <ManageCookiesButton className="mt-10 rounded-full bg-brand-blue-deep px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-main" />
      </DetailLayout>
    </>
  );
}
