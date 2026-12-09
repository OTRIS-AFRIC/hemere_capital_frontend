/**
 * Contenu éditorial du site, issu du document
 * « HEMERE CAPITAL – Script du site internet (version finale) ».
 *
 * Les pages répétitives (objectifs, solutions, pages focus, mentions légales)
 * sont générées dans content/site.json par scripts/parse-script.py.
 */
import raw from "@/content/site.json";

export type Item = { label?: string; text: string };

export type Block = {
  title?: string;
  text?: string;
  items?: Item[];
  after?: string[];
  table?: { purpose: string; basis: string }[];
};

export type DetailPage = {
  slug?: string;
  name?: string;
  title?: string;
  tagline?: string;
  intro?: string;
  blocks: Block[];
  interventions?: string[];
  accompaniment?: string[];
  forWhom?: string;
  warning?: string;
};

export type Card = Item & { slug: string };

export type SolutionCategory = {
  slug: string;
  name: string;
  title: string;
  intro: string;
  access?: string;
  warning?: string;
  cards: Card[];
  products: (DetailPage & { slug: string; name: string })[];
};

type SiteContent = {
  objectifs: (DetailPage & { slug: string; name: string })[];
  focus: { dirigeants: DetailPage; luxembourg: DetailPage };
  solutions: SolutionCategory[];
  mentions: DetailPage;
  confidentialite: DetailPage;
  cookies: DetailPage;
};

export const content = raw as SiteContent;

export const CONTACT = {
  email: "contact@hemere-capital.fr",
  phone: "07 60 55 64 38",
  phoneHref: "tel:+33760556438",
  address: "66 avenue des Champs-Élysées, 75008 Paris",
  clientSpaceUrl: "https://my.wizio.fr/",
};

export const FOCUS_PAGES = [
  { slug: "accompagnement-dirigeants", name: "Accompagnement des dirigeants d'entreprise", data: content.focus.dirigeants },
  { slug: "ingenierie-financiere-luxembourgeoise", name: "Ingénierie financière luxembourgeoise", data: content.focus.luxembourg },
] as const;

export const getObjectif = (slug: string) => content.objectifs.find((o) => o.slug === slug);
export const getCategory = (slug: string) => content.solutions.find((c) => c.slug === slug);
export const getProduct = (cat: string, slug: string) => getCategory(cat)?.products.find((p) => p.slug === slug);
export const getFocus = (slug: string) => FOCUS_PAGES.find((f) => f.slug === slug);

export type NavLink = { name: string; href: string; children?: NavLink[] };

export const NAVIGATION: NavLink[] = [
  { name: "Accueil", href: "/" },
  {
    name: "À propos",
    href: "/a-propos",
    children: [
      { name: "Notre histoire", href: "/a-propos#notre-histoire" },
      { name: "Une vision, un engagement", href: "/a-propos#vision" },
      { name: "Nos fondations", href: "/a-propos#fondations" },
      { name: "Un cadre réglementaire exigeant", href: "/a-propos#cadre-reglementaire" },
    ],
  },
  {
    name: "Vos objectifs",
    href: "/vos-objectifs",
    children: content.objectifs.map((o) => ({ name: o.name, href: `/vos-objectifs/${o.slug}` })),
  },
  {
    name: "Nos expertises",
    href: "/nos-expertises",
    children: [
      { name: "Conseils & ingénierie patrimoniale", href: "/nos-expertises#ingenierie-patrimoniale" },
      { name: "Accompagnement des dirigeants", href: "/nos-expertises/accompagnement-dirigeants" },
      { name: "Ingénierie financière luxembourgeoise", href: "/nos-expertises/ingenierie-financiere-luxembourgeoise" },
    ],
  },
  {
    name: "Nos solutions",
    href: "/nos-solutions",
    children: content.solutions.map((c) => ({
      name: c.name,
      href: `/nos-solutions/${c.slug}`,
      children: c.products.map((p) => ({ name: p.name, href: `/nos-solutions/${c.slug}/${p.slug}` })),
    })),
  },
  { name: "Blog", href: "/blog" },
];

/** Photos (dossier public/) associées aux pages, par slug. */
export const PAGE_IMAGES: Record<string, string> = {
  "assurance-vie": "/solutions/assurance-vie.jpg",
  "assurance-vie-luxembourgeoise": "/a-vie-paysage.jpg",
  "contrat-de-capitalisation": "/solutions/contrat-capitalisation.jpg",
  "plan-epargne-retraite": "/solutions/plan-epargne-retraite.jpg",
  "compte-titres": "/solutions/cto-pea.jpg",
  "pea-et-pea-pme": "/solutions/cto-pea.jpg",
  "scpi-et-opci": "/scpi.jpg",
  "bois-forets-et-vignobles": "/solutions/bois-forets-vignobles.jpg",
  "prevoyance-individuelle": "/solutions/prevoyance.jpg",
  "sante-individuelle": "/solutions/mutuelle-sante.jpg",
  "transmission-de-votre-patrimoine": "/transmission-patrimoniale.avif",
};


/** Photo représentant chaque catégorie de solutions. */
export const CATEGORY_IMAGES: Record<string, string> = {
  "placements-financiers": "/a-vieportrait.jpg",
  "placements-immobiliers": "/scpi.jpg",
  "non-cote-private-equity": "/1123.jpg",
  "protection-prevoyance": "/solutions/prevoyance.jpg",
};

/** Première phrase d'un texte, pour les accroches courtes. */
export const firstSentence = (text: string) => text.match(/^.+?[.!?](\s|$)/)?.[0].trim() ?? text;
