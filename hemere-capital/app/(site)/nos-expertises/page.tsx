import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { ItemList } from "@/components/site/DetailContent";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "Nos expertises | HEMERE CAPITAL",
  description: "Des expertises patrimoniales, financières et juridiques réunies autour d'un interlocuteur unique.",
};

const SECTIONS = [
  {
    id: "ingenierie-patrimoniale",
    title: "Conseils & Ingénierie Patrimoniale",
    text: "Nous accompagnons les particuliers et les familles dans la construction, l'organisation et le développement de leur patrimoine. Chaque recommandation part d'une analyse complète de votre situation personnelle, de vos objectifs et de vos projets, et s'inscrit dans une stratégie suivie dans le temps.",
    items: [
      "Diagnostic civil, fiscal, budgétaire et successoral",
      "Placements et investissements financiers",
      "Investissement immobilier",
      "Optimisation fiscale",
      "Préparation de la retraite",
      "Protection de la famille et du patrimoine",
      "Transmission et succession",
    ].map((text) => ({ text })),
  },
  {
    id: "dirigeants",
    title: "Accompagnement des dirigeants d'entreprise",
    text: "Chef d'entreprise, associé ou professionnel libéral, votre patrimoine personnel et votre activité sont étroitement liés : une décision prise pour l'un a presque toujours des effets sur l'autre, qu'il s'agisse de votre fiscalité, de votre protection sociale ou de la sécurité de vos proches. Nous vous accompagnons à chaque étape de votre vie de dirigeant, de la création au développement puis à la cession, avec une stratégie qui tient compte de ces interactions. Nous travaillons en lien avec votre expert-comptable et votre avocat, afin que chaque décision soit cohérente sur les plans patrimonial, fiscal et juridique.",
    items: [
      { label: "Organisation du patrimoine du dirigeant", text: "choix du mode de détention de votre entreprise et de votre immobilier professionnel (détention directe, société holding, société civile), au regard de vos revenus, de la protection de vos biens et de vos projets." },
      { label: "Optimisation de la rémunération", text: "recherche de l'équilibre entre salaire, dividendes, épargne salariale et retraite d'entreprise, en mesurant pour chacun la fiscalité, les cotisations sociales et les droits ouverts." },
      { label: "Protection sociale et prévoyance", text: "analyse de votre couverture en cas d'arrêt de travail, d'invalidité ou de décès, et mise en place des garanties adaptées pour vous, vos proches, vos associés et l'entreprise." },
      { label: "Préparation de la cession d'entreprise", text: "anticipation de l'opération plusieurs années à l'avance, analyse de ses conséquences fiscales et choix des régimes prévus par la loi." },
      { label: "Anticipation de la transmission", text: "organisation de la transmission de l'entreprise à vos enfants ou à vos collaborateurs, en préservant l'équilibre entre vos héritiers et la continuité de l'activité." },
      { label: "Articulation entre patrimoine privé et professionnel", text: "constitution d'un patrimoine personnel qui ne dépend pas uniquement de votre société, puis réemploi des capitaux issus d'une éventuelle cession." },
    ],
    more: { href: "/nos-expertises/accompagnement-dirigeants", label: "Accompagnement du dirigeant d'entreprise" },
  },
  {
    id: "luxembourg",
    title: "Conseil & Ingénierie Financière Luxembourgeoise",
    text: "Le Luxembourg est l'une des principales places européennes de l'assurance-vie et de la capitalisation. Les contrats qui y sont souscrits associent un cadre de protection spécifique, un large choix de supports d'investissement et de la souplesse. Nous étudions avec vous l'intérêt de ces solutions au regard de vos objectifs, de votre situation familiale et de votre résidence fiscale, puis nous vous accompagnons dans leur mise en place et leur suivi, en lien avec les assureurs et les banques dépositaires.",
    itemsTitle: "Nos domaines d'intervention",
    items: [
      { label: "Assurance-vie luxembourgeoise", text: "un contrat qui repose sur le « triangle de sécurité », les actifs étant déposés auprès d'une banque dépositaire distincte de l'assureur, sous le contrôle du Commissariat aux assurances (CAA)." },
      { label: "Contrats de capitalisation luxembourgeois", text: "une enveloppe adaptée à la gestion d'un capital sur le long terme, accessible aux personnes physiques comme aux personnes morales." },
      { label: "Solutions d'investissement internationales", text: "l'accès, selon les contrats, à des fonds d'investissement, à la gestion sous mandat et aux fonds internes dédiés ou collectifs." },
      { label: "Diversification des placements", text: "la répartition de votre épargne entre plusieurs classes d'actifs, zones géographiques et devises." },
      { label: "Structuration des investissements", text: "l'organisation de vos contrats et de leurs clauses bénéficiaires en cohérence avec votre stratégie de transmission et votre éventuelle mobilité." },
      { label: "Sélection des solutions adaptées à votre situation", text: "le choix de l'assureur, du contrat et du mode de gestion, après comparaison des frais, des conditions d'accès et des risques, notamment le risque de perte en capital sur les unités de compte." },
    ],
    more: { href: "/nos-expertises/ingenierie-financiere-luxembourgeoise", label: "Ingénierie Financière Luxembourgeoise" },
  },
];

export default function ExpertisesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos expertises"
        title="Des expertises réunies autour d'un interlocuteur unique"
        crumbs={[{ name: "Nos expertises" }]}
      />
      <section className="px-4 pt-20 md:px-8 lg:px-page">
        <p className="mx-auto max-w-4xl text-lg leading-relaxed text-brand-blue-deep lg:text-xl">
          Votre situation patrimoniale mêle le plus souvent des enjeux personnels, familiaux, professionnels et fiscaux. HEMERE
          CAPITAL les aborde dans leur ensemble : nous réunissons autour de vous les expertises patrimoniales, financières et
          juridiques que votre situation appelle, et votre conseiller dédié en assure la coordination. Il reste votre interlocuteur
          direct, de la première analyse au suivi dans la durée.
        </p>
      </section>

      {SECTIONS.map((s, i) => (
        <section key={s.id} id={s.id} className="scroll-mt-24 px-4 py-16 md:px-8 lg:px-page">
          <FadeIn className="mx-auto grid max-w-7xl gap-10 rounded-3xl border border-brand-blue-light/25 p-8 lg:grid-cols-12 lg:p-14">
            <div className="lg:col-span-5">
              <span className="font-accent text-5xl text-brand-yellow-dark">0{i + 1}</span>
              <h2 className="mt-4 text-2xl font-bold text-brand-blue-deep lg:text-3xl">{s.title}</h2>
              <p className="mt-6 leading-relaxed text-brand-blue-main">{s.text}</p>
              {s.more && (
                <Link href={s.more.href} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-blue-deep px-6 py-3 text-sm font-semibold text-white hover:bg-brand-blue-main">
                  En savoir plus : {s.more.label} <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
            <div className="lg:col-span-7">
              {s.itemsTitle && <p className="mb-4 font-semibold text-brand-blue-deep">{s.itemsTitle} :</p>}
              <ItemList items={s.items} />
            </div>
          </FadeIn>
        </section>
      ))}

      <div className="pb-16" />
      <CtaBand />
    </>
  );
}
