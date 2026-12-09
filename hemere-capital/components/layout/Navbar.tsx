"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, User } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavLink } from "@/lib/site";

function isActive(pathname: string, href: string) {
  const base = href.split("#")[0];
  return base === "/" ? pathname === "/" : pathname.startsWith(base);
}

function DesktopDropdown({ link }: { link: NavLink }) {
  const mega = link.children?.some((c) => c.children?.length);
  return (
    <div
      className={cn(
        "invisible absolute top-full z-50 pt-5 opacity-0 transition-all duration-300",
        "translate-y-2 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100",
        "group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100",
        mega ? "left-1/2 -translate-x-[60%]" : "left-1/2 -translate-x-1/2",
      )}
    >
      <div
        className={cn(
          "overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_80px_-20px_rgba(49,62,69,0.35)] ring-1 ring-brand-blue-deep/5",
          mega ? "w-[60rem]" : "w-80",
        )}
      >
        {mega ? (
          <div className="grid grid-cols-12">
            <div className="col-span-4 flex flex-col justify-between bg-brand-blue-deep p-8 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-yellow">{link.name}</p>
                <p className="mt-4 font-accent text-2xl leading-snug">
                  Des solutions choisies pour <em>votre</em> stratégie, jamais l&apos;inverse.
                </p>
              </div>
              <Link href={link.href} className="group/cta mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-yellow">
                Toutes les solutions
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
              </Link>
            </div>
            <div className="col-span-8 grid grid-cols-2 gap-x-8 gap-y-7 p-8">
              {link.children!.map((cat) => (
                <div key={cat.href}>
                  <Link href={cat.href} className="mb-3 block text-sm font-semibold text-brand-blue-deep hover:text-brand-yellow-dark">
                    {cat.name}
                  </Link>
                  <ul className="space-y-1.5">
                    {cat.children?.map((p) => (
                      <li key={p.href}>
                        <Link href={p.href} className="text-[13px] text-brand-blue-muted transition-colors hover:text-brand-blue-deep">
                          {p.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <ul className="p-3">
            {link.children!.map((c) => (
              <li key={c.href}>
                <Link
                  href={c.href}
                  className="group/item flex items-center justify-between rounded-2xl px-4 py-3 text-sm text-brand-blue-main transition-colors hover:bg-brand-cream hover:text-brand-blue-deep"
                >
                  {c.name}
                  <ArrowUpRight className="h-4 w-4 shrink-0 opacity-0 transition-opacity group-hover/item:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/** La navigation est passée par le layout serveur pour ne pas embarquer le contenu du site côté client. */
export function Navbar({ links = [] }: { links?: NavLink[] }) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Bloque le défilement de la page derrière le menu plein écran
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Ferme le menu mobile à chaque navigation
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMobileMenuOpen(false);
  }

  // Logo au centre : la navigation est répartie de part et d'autre
  const split = Math.ceil(links.length / 2) + 1;
  const left = links.slice(0, split);
  const right = links.slice(split);

  const renderLink = (link: NavLink) => {
    const active = isActive(pathname, link.href);
    return (
      <div key={link.href} className="group relative">
        <Link
          href={link.href}
          aria-current={active ? "page" : undefined}
          className={cn(
            "relative flex items-center gap-1 rounded-full px-3 py-2 text-[14px] font-medium whitespace-nowrap transition-colors",
            active ? "text-brand-blue-deep" : "text-brand-blue-deep/70 hover:text-brand-blue-deep",
          )}
        >
          {link.name}
          {link.children && <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform duration-300 group-hover:rotate-180" />}
          <span
            className={cn(
              "absolute inset-x-3 -bottom-0.5 h-px origin-left bg-brand-yellow-dark transition-transform duration-300",
              active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
            )}
          />
        </Link>
        {link.children && <DesktopDropdown link={link} />}
      </div>
    );
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={cn(
          "relative z-10 mx-auto flex items-center justify-between rounded-full transition-all duration-500 ease-out xl:grid xl:grid-cols-[1fr_auto_1fr] xl:gap-4",
          isScrolled || mobileMenuOpen
            ? "max-w-7xl bg-white/90 py-1 pl-4 pr-2 shadow-[0_10px_40px_-15px_rgba(49,62,69,0.35)] ring-1 ring-brand-blue-deep/5 backdrop-blur-xl"
            : "max-w-7xl bg-white/95 py-2 pl-4 pr-2 shadow-[0_10px_40px_-15px_rgba(49,62,69,0.35)] ring-1 ring-brand-blue-deep/5 backdrop-blur-xl",
        )}
      >
        {/* Navigation desktop, partie gauche */}
        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Navigation principale">
          {left.map(renderLink)}
        </nav>

        {/* Logo centré */}
        <Link href="/" className="relative flex items-center xl:justify-self-center" aria-label="HEMERE CAPITAL, retour à l'accueil">
          <div className={cn("relative transition-all duration-500", isScrolled ? "h-14 w-14" : "h-[72px] w-[72px]")}>
            <Image src="/HEMERE logo 200x200px-sRGB.png" alt="HEMERE CAPITAL" fill priority sizes="72px" className="object-contain" />
          </div>
        </Link>

        {/* Navigation desktop, partie droite */}
        <div className="hidden items-center justify-end gap-0.5 xl:flex">
          <nav className="flex items-center gap-0.5" aria-label="Navigation secondaire">
            {right.map(renderLink)}
          </nav>
          <Link
            href="/espace-client"
            className="ml-1 flex items-center gap-2 rounded-full px-3 py-2.5 text-[14px] font-medium text-brand-blue-deep transition-colors hover:bg-brand-blue-deep/5"
          >
            <User className="h-4 w-4" />
            Espace client
          </Link>
          <Link
            href="/contact"
            className="group/cta ml-1 flex items-center gap-2 rounded-full bg-brand-blue-deep py-2 pl-5 pr-2 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-main"
          >
            Contact
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-yellow text-brand-blue-deep transition-transform duration-300 group-hover/cta:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>

        {/* Bouton menu mobile */}
        <button
          className="flex h-12 items-center gap-3 rounded-full bg-brand-blue-deep pl-5 pr-4 text-sm font-medium text-white xl:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? "Fermer" : "Menu"}
          <span className="relative block h-3 w-5" aria-hidden>
            <span className={cn("absolute left-0 h-px w-5 bg-current transition-all duration-300", mobileMenuOpen ? "top-1.5 rotate-45" : "top-0")} />
            <span className={cn("absolute left-0 h-px w-5 bg-current transition-all duration-300", mobileMenuOpen ? "top-1.5 -rotate-45" : "top-3")} />
          </span>
        </button>
      </div>

      {/* Menu mobile plein écran */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 overflow-y-auto bg-brand-cream px-6 pt-28 pb-10 xl:hidden"
          >
            <nav aria-label="Navigation mobile" className="mx-auto max-w-xl">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.4 }}
                  className="border-b border-brand-blue-deep/10 py-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <Link href={link.href} className="font-accent text-3xl text-brand-blue-deep">
                      {link.name}
                    </Link>
                    {link.children && (
                      <button
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-blue-deep/15 text-brand-blue-deep"
                        aria-label={`Afficher le sous-menu ${link.name}`}
                        aria-expanded={openSection === link.href}
                        onClick={() => setOpenSection(openSection === link.href ? null : link.href)}
                      >
                        <ChevronDown className={cn("h-5 w-5 transition-transform", openSection === link.href && "rotate-180")} />
                      </button>
                    )}
                  </div>
                  {link.children && openSection === link.href && (
                    <ul className="mt-3 space-y-1">
                      {link.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block py-1.5 text-brand-blue-main">
                            {c.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              ))}
              <div className="mt-10 flex flex-col gap-3">
                <Link href="/contact" className="flex items-center justify-between rounded-full bg-brand-blue-deep py-2 pl-6 pr-2 font-semibold text-white">
                  Nous contacter
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-yellow text-brand-blue-deep">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </Link>
                <Link href="/espace-client" className="flex items-center justify-center gap-2 rounded-full border border-brand-blue-deep/20 px-6 py-3.5 font-semibold text-brand-blue-deep">
                  <User className="h-4 w-4" />
                  Espace client
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
