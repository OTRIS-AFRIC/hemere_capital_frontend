import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Anciennes URL (branche develop) → arborescence du script du site
  async redirects() {
    const solutions: Record<string, string> = {
      "assurance-vie": "placements-financiers/assurance-vie",
      "contrat-capitalisation": "placements-financiers/contrat-de-capitalisation",
      "plan-epargne-retraite": "placements-financiers/plan-epargne-retraite",
      "cto-pea": "placements-financiers/compte-titres",
      "prevoyance": "protection-prevoyance/prevoyance-individuelle",
      "mutuelle-sante": "protection-prevoyance/sante-individuelle",
      "plan-epargne-entreprise": "protection-prevoyance/epargne-salariale",
      "scpi": "placements-immobiliers/scpi-et-opci",
      "bois-forets-vignobles": "placements-immobiliers/bois-forets-et-vignobles",
      "investissements-immobiliers": "placements-immobiliers",
      "capital-investissement": "non-cote-private-equity/capital-investissement",
      "club-deals": "non-cote-private-equity/club-deals",
      "loi-girardin": "non-cote-private-equity/girardin",
    };
    const objectifs: Record<string, string> = {
      "revenus-complementaires": "vos-revenus-complementaires",
      "transmission": "transmission-de-votre-patrimoine",
    };
    return [
      { source: "/about", destination: "/a-propos", permanent: true },
      { source: "/notre-demarche", destination: "/#demarche", permanent: true },
      { source: "/services", destination: "/vos-objectifs", permanent: true },
      ...Object.entries(objectifs).map(([from, to]) => ({
        source: `/services/${from}`,
        destination: `/vos-objectifs/${to}`,
        permanent: true,
      })),
      { source: "/services/:slug", destination: "/vos-objectifs/:slug", permanent: true },
      { source: "/solutions", destination: "/nos-solutions", permanent: true },
      ...Object.entries(solutions).map(([from, to]) => ({
        source: `/solutions/${from}`,
        destination: `/nos-solutions/${to}`,
        permanent: true,
      })),
      { source: "/solutions/:slug([^.]+)", destination: "/nos-solutions", permanent: true },
    ];
  },
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api-hemere-capital.nervyx.com',
        port: "",
        pathname: '/**',
      },
    ],
  },
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
};

export default nextConfig;
