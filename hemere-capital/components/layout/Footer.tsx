import Link from "next/link";
import { CONTACT, NAVIGATION } from "@/lib/site";
import { ManageCookiesButton } from "@/components/site/CookieBanner";

export function Footer() {
  const columns = NAVIGATION.filter((l) => l.children && l.href !== "/nos-solutions");
  const solutions = NAVIGATION.find((l) => l.href === "/nos-solutions");

  return (
    <footer className="relative bg-brand-blue-deep px-4 pt-20 pb-10 text-white md:px-8 lg:px-page">
      {/* Double bande */}
      <div className="absolute inset-x-0 top-0 h-1 bg-brand-yellow" />
      <div className="absolute inset-x-0 top-2 h-px bg-brand-yellow/40" />

      <div className="mx-auto max-w-7xl space-y-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <p className="text-lg font-bold">
              HEMERE <span className="font-accent font-normal text-brand-yellow">Capital</span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Un conseil patrimonial global, sur mesure, porté par un interlocuteur dédié.
            </p>
            <div className="mt-6 space-y-1 text-sm text-white/60">
              <p>{CONTACT.address}</p>
              <p><a href={CONTACT.phoneHref} className="hover:text-brand-yellow">{CONTACT.phone}</a></p>
              <p><a href={`mailto:${CONTACT.email}`} className="hover:text-brand-yellow">{CONTACT.email}</a></p>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.href}>
              <Link href={col.href} className="text-xs font-bold uppercase tracking-widest text-brand-yellow">
                {col.name}
              </Link>
              <ul className="mt-4 space-y-2">
                {col.children!.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className="text-sm text-white/60 hover:text-white">{c.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {solutions && (
            <div>
              <Link href={solutions.href} className="text-xs font-bold uppercase tracking-widest text-brand-yellow">
                {solutions.name}
              </Link>
              <ul className="mt-4 space-y-2">
                {solutions.children!.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className="text-sm text-white/60 hover:text-white">{c.name}</Link>
                  </li>
                ))}
                <li><Link href="/blog" className="text-sm text-white/60 hover:text-white">Blog</Link></li>
              </ul>
            </div>
          )}
        </div>

        <div className="border-t border-white/10 pt-10 text-xs leading-relaxed text-white/40">
          HEMERE CAPITAL — SAS au capital de 10 000 € — RCS Paris 938 743 234. Immatriculée à l&apos;ORIAS sous le n° 25002145
          (www.orias.fr) en qualité de conseiller en investissements financiers (CIF), adhérent de la CNCGP, association agréée
          par l&apos;AMF ; courtier en assurance ; courtier en opérations de banque et en services de paiement. Carte
          professionnelle « Transactions sur immeubles et fonds de commerce » n° CPI 7501 2025 000 000 156 délivrée par la CCI
          de Paris Île-de-France. Les informations présentées sur ce site ne constituent pas un conseil personnalisé. Tout
          investissement comporte un risque de perte en capital.
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 text-xs md:flex-row">
          <span className="font-semibold text-brand-yellow">© {new Date().getFullYear()} HEMERE CAPITAL</span>
          <div className="flex flex-wrap justify-center gap-6 text-white/50">
            <Link href="/mentions-legales" className="hover:text-brand-yellow">Mentions légales</Link>
            <Link href="/politique-de-confidentialite" className="hover:text-brand-yellow">Politique de confidentialité &amp; Cookies</Link>
            <ManageCookiesButton className="hover:text-brand-yellow" />
          </div>
        </div>
      </div>
    </footer>
  );
}
