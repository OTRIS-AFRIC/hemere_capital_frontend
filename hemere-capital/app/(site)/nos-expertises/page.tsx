import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { FadeIn } from "@/components/motion/FadeIn";
import { cn } from "@/lib/utils";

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

      {/* Introduction et sommaire des chapitres */}
      <section className="bg-brand-cream px-4 pb-20 md:px-8 lg:px-page lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-8">
            <p className="text-lg leading-relaxed text-brand-blue-deep sm:text-xl lg:text-[1.6rem] lg:leading-[1.55]">
              Votre situation patrimoniale mêle le plus souvent des enjeux personnels, familiaux, professionnels et fiscaux. HEMERE
              CAPITAL les aborde dans leur ensemble : nous réunissons autour de vous les expertises patrimoniales, financières et
              juridiques que votre situation appelle, et votre conseiller dédié en assure la coordination.{" "}
              <span className="font-accent italic text-brand-blue-muted">
                Il reste votre interlocuteur direct, de la première analyse au suivi dans la durée.
              </span>
            </p>
          </FadeIn>
          <nav aria-label="Nos trois expertises" className="lg:col-span-4">
            <ol className="border-t border-brand-blue-deep/15">
              {SECTIONS.map((s, i) => (
                <li key={s.id} className="border-b border-brand-blue-deep/15">
                  <a href={`#${s.id}`} className="group flex items-baseline gap-4 py-5">
                    <span className="font-accent text-lg text-brand-yellow-dark">0{i + 1}</span>
                    <span className="flex-1 font-medium text-brand-blue-deep transition-transform duration-300 group-hover:translate-x-1">
                      {s.title}
                    </span>
                    <ArrowDown className="h-4 w-4 text-brand-blue-muted transition-transform group-hover:translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {SECTIONS.map((s, i) => {
        const dark = i === 1;
        return (
          <section
            key={s.id}
            id={s.id}
            className={cn(
              "relative scroll-mt-24 px-4 py-20 md:px-8 lg:px-page lg:py-28",
              dark ? "z-10 -my-10 rounded-[2.5rem] bg-brand-blue-deep lg:rounded-[4rem]" : "bg-white",
            )}
          >
            <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Titre fixe pendant la lecture */}
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-32">
                  <span className={cn("font-accent text-7xl leading-none lg:text-8xl", dark ? "text-brand-yellow" : "text-brand-yellow-dark")}>
                    0{i + 1}
                  </span>
                  <h2 className={cn("mt-6 text-3xl font-semibold leading-tight tracking-tight lg:text-[2.4rem]", dark ? "text-white" : "text-brand-blue-deep")}>
                    {s.title}
                  </h2>
                  <p className={cn("mt-6 leading-relaxed", dark ? "text-white/70" : "text-brand-blue-main")}>{s.text}</p>
                  {s.more && (
                    <Link
                      href={s.more.href}
                      className={cn(
                        "group mt-8 inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-sm font-semibold",
                        dark ? "bg-brand-yellow text-brand-blue-deep" : "bg-brand-blue-deep text-white",
                      )}
                    >
                      {s.more.label}
                      <span className={cn("flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45", dark ? "bg-brand-blue-deep/10" : "bg-white/15")}>
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                  )}
                </div>
              </div>

              {/* Contenu */}
              <div className="lg:col-span-7">
                <p className={cn("mb-6 text-xs font-semibold uppercase tracking-[0.3em]", dark ? "text-brand-yellow" : "text-brand-blue-muted")}>
                  {s.itemsTitle ?? "Nous intervenons sur"}
                </p>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {s.items.map((it, k) => (
                    <li key={k}>
                      <FadeIn
                        delay={(k % 2) * 0.06}
                        className={cn(
                          "h-full rounded-[1.5rem] p-6 transition-colors duration-300",
                          dark ? "bg-white/[0.06] hover:bg-white/[0.1]" : "bg-brand-cream hover:bg-[#EFE6D3]",
                        )}
                      >
                        <span className={cn("font-accent text-sm", dark ? "text-brand-yellow" : "text-brand-yellow-dark")}>
                          {String(k + 1).padStart(2, "0")}
                        </span>
                        {"label" in it && it.label ? (
                          <>
                            <p className={cn("mt-3 font-semibold leading-snug", dark ? "text-white" : "text-brand-blue-deep")}>{it.label}</p>
                            <p className={cn("mt-2 text-sm leading-relaxed first-letter:uppercase", dark ? "text-white/65" : "text-brand-blue-main")}>
                              {it.text}
                            </p>
                          </>
                        ) : (
                          <p className={cn("mt-3 font-medium leading-snug", dark ? "text-white" : "text-brand-blue-deep")}>{it.text}</p>
                        )}
                      </FadeIn>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        );
      })}

      <CtaBand />
    </>
  );
}
