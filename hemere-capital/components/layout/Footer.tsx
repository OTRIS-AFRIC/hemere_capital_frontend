import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CONTACT, NAVIGATION } from "@/lib/site";
import { ManageCookiesButton } from "@/components/site/CookieBanner";

export function Footer() {
  const columns = NAVIGATION.filter((l) => l.children && l.href !== "/nos-solutions");
  const solutions = NAVIGATION.find((l) => l.href === "/nos-solutions");

  return (
    <footer className="bg-brand-cream px-2 pt-2 sm:px-3">
      <div className="overflow-hidden rounded-t-[2.5rem] bg-brand-blue-deep px-4 pt-14 pb-6 text-white md:px-8 lg:rounded-t-[3rem] lg:px-page lg:pt-16">
      <div className="mx-auto max-w-7xl space-y-10">
        {/* Accroche + contact */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <p className="max-w-2xl text-2xl font-semibold leading-tight tracking-tight lg:text-[2rem]">
            Un conseil patrimonial global,{" "}
            <span className="font-accent font-normal italic text-brand-yellow">porté par un interlocuteur dédié.</span>
          </p>
          <div className="flex shrink-0 flex-col gap-2 lg:items-end">
            <a href={`mailto:${CONTACT.email}`} className="group inline-flex items-center gap-2 text-base text-white transition-colors hover:text-brand-yellow">
              {CONTACT.email}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
            </a>
            <a href={CONTACT.phoneHref} className="text-base text-white/70 transition-colors hover:text-brand-yellow">
              {CONTACT.phone}
            </a>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/40">Nous joindre</p>
            <div className="mt-3 space-y-1.5 text-sm text-white/70">
              <p>{CONTACT.address}</p>
              <p><a href={CONTACT.phoneHref} className="hover:text-brand-yellow">{CONTACT.phone}</a></p>
              <p><a href={`mailto:${CONTACT.email}`} className="hover:text-brand-yellow">{CONTACT.email}</a></p>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.href}>
              <Link href={col.href} className="block text-xs font-semibold uppercase tracking-[0.25em] text-white/40 hover:text-brand-yellow">
                {col.name}
              </Link>
              <ul className="mt-3 space-y-1.5">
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
              <Link href={solutions.href} className="block text-xs font-semibold uppercase tracking-[0.25em] text-white/40 hover:text-brand-yellow">
                {solutions.name}
              </Link>
              <ul className="mt-3 space-y-1.5">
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

        <div className="text-xs leading-relaxed text-white/40">
          HEMERE CAPITAL — SAS au capital de 10 000 € — RCS Paris 938 743 234. Immatriculée à l&apos;ORIAS sous le n° 25002145
          (www.orias.fr) en qualité de conseiller en investissements financiers (CIF), adhérent de la CNCGP, association agréée
          par l&apos;AMF ; courtier en assurance ; courtier en opérations de banque et en services de paiement. Carte
          professionnelle « Transactions sur immeubles et fonds de commerce » n° CPI 7501 2025 000 000 156 délivrée par la CCI
          de Paris Île-de-France. Les informations présentées sur ce site ne constituent pas un conseil personnalisé. Tout
          investissement comporte un risque de perte en capital.
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs md:flex-row">
          <span className="text-white/50">© {new Date().getFullYear()} HEMERE CAPITAL</span>
          <div className="flex flex-wrap justify-center gap-6 text-white/50">
            <Link href="/mentions-legales" className="hover:text-brand-yellow">Mentions légales</Link>
            <Link href="/politique-de-confidentialite" className="hover:text-brand-yellow">Politique de confidentialité &amp; Cookies</Link>
            <ManageCookiesButton className="hover:text-brand-yellow" />
          </div>
        </div>
      </div>

      {/* Signature géante */}
      <p
        aria-hidden
        className="mx-auto mt-8 max-w-7xl select-none whitespace-nowrap text-center text-[12vw] font-semibold leading-[0.8] tracking-tighter text-white/[0.06] lg:text-[8rem]"
      >
        HEMERE <span className="font-accent font-normal italic">Capital</span>
      </p>
      </div>
    </footer>
  );
}
