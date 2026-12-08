import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { Prose } from "@/components/site/DetailContent";
import { UnsubscribeNewsletter } from "@/components/site/UnsubscribeNewsletter";

export const metadata: Metadata = {
  title: "Désinscription | HEMERE CAPITAL",
  robots: { index: false },
};

type Props = { searchParams: Promise<{ token?: string }> };

export default async function UnsubscribePage({ searchParams }: Props) {
  const { token } = await searchParams;
  return (
    <>
      <PageHero title="Lettre d'information" crumbs={[{ name: "Désinscription" }]} />
      <Prose>
        <UnsubscribeNewsletter token={token ?? ""} />
      </Prose>
    </>
  );
}
