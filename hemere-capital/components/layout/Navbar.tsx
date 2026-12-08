"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, User, ChevronDown } from "lucide-react";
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
        "invisible absolute left-1/2 top-full z-50 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100",
        mega ? "-translate-x-[62%]" : "-translate-x-1/2",
      )}
    >
      <div
        className={cn(
          "rounded-2xl border border-brand-blue-light/20 bg-white p-6 shadow-2xl",
          mega ? "grid w-[56rem] grid-cols-4 gap-6" : "w-72",
        )}
      >
        {mega
          ? link.children!.map((cat) => (
              <div key={cat.href}>
                <Link href={cat.href} className="mb-3 block text-xs font-bold uppercase tracking-widest text-brand-blue-deep hover:text-brand-yellow-dark">
                  {cat.name}
                </Link>
                <ul className="space-y-1.5">
                  {cat.children?.map((p) => (
                    <li key={p.href}>
                      <Link href={p.href} className="text-sm text-brand-blue-muted hover:text-brand-blue-deep">
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          : (
            <ul className="space-y-1">
              {link.children!.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="block rounded-lg px-3 py-2 text-sm text-brand-blue-main hover:bg-brand-yellow/20 hover:text-brand-blue-deep">
                    {c.name}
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
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Ferme le menu mobile à chaque navigation
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMobileMenuOpen(false);
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 transition-all duration-300">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between transition-all duration-300",
          isScrolled
            ? "rounded-2xl border border-white/20 bg-white/95 px-6 py-2 shadow-lg backdrop-blur-md"
            : "bg-transparent px-2 py-0",
        )}
      >
        {/* Logo */}
        <Link href="/" className="group relative flex items-center">
          <div className="relative mr-3 h-16 w-16 transition-transform duration-300 group-hover:scale-105">
            <Image src="/HEMERE logo 200x200px-sRGB.png" alt="Logo HEMERE CAPITAL" fill sizes="64px" className="object-contain" />
          </div>
          <span className={cn("text-lg font-bold tracking-tight", isScrolled ? "text-brand-blue-deep" : "text-white")}>
            HEMERE <span className="font-accent font-normal text-brand-yellow-dark">Capital</span>
          </span>
        </Link>

        {/* Navigation desktop */}
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Navigation principale">
          {links.map((link) => (
            <div key={link.href} className="group relative">
              <Link
                href={link.href}
                className={cn(
                  "flex items-center gap-1 py-2 text-[13px] font-medium uppercase tracking-wide transition-colors hover:text-brand-yellow-dark",
                  isScrolled ? "text-brand-blue-deep/80" : "text-white/90",
                  isActive(pathname, link.href) && "text-brand-yellow-dark",
                )}
              >
                {link.name}
                {link.children && <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />}
              </Link>
              {link.children && <DesktopDropdown link={link} />}
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Link href="/contact" className="rounded-xl bg-brand-yellow px-5 py-2.5 text-sm font-semibold text-brand-blue-deep transition-colors hover:bg-brand-yellow-dark">
            Nous contacter
          </Link>
          <Link
            href="/espace-client"
            className={cn(
              "flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors",
              isScrolled
                ? "border-brand-blue-deep/20 text-brand-blue-deep hover:bg-brand-blue-deep hover:text-white"
                : "border-white/30 text-white hover:bg-white/10",
            )}
          >
            <User className="h-4 w-4" />
            Espace client
          </Link>
        </div>

        {/* Bouton menu mobile */}
        <button
          className={cn("p-2 xl:hidden", isScrolled ? "text-brand-blue-deep" : "text-white")}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 max-h-[80vh] overflow-y-auto rounded-2xl border border-brand-blue-light/20 bg-white shadow-xl xl:hidden"
          >
            <div className="flex flex-col p-6">
              {links.map((link) => (
                <div key={link.href} className="border-b border-brand-blue-light/15 py-3">
                  <div className="flex items-center justify-between">
                    <Link href={link.href} className="font-semibold uppercase tracking-wide text-brand-blue-deep">
                      {link.name}
                    </Link>
                    {link.children && (
                      <button
                        className="p-1 text-brand-blue-muted"
                        aria-label={`Afficher le sous-menu ${link.name}`}
                        onClick={() => setOpenSection(openSection === link.href ? null : link.href)}
                      >
                        <ChevronDown className={cn("h-5 w-5 transition-transform", openSection === link.href && "rotate-180")} />
                      </button>
                    )}
                  </div>
                  {link.children && openSection === link.href && (
                    <ul className="mt-2 space-y-1 pl-3">
                      {link.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block py-1.5 text-sm text-brand-blue-main">
                            {c.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              <div className="mt-6 flex flex-col gap-3">
                <Link href="/contact" className="rounded-xl bg-brand-yellow px-5 py-3 text-center font-semibold text-brand-blue-deep">
                  Nous contacter
                </Link>
                <Link href="/espace-client" className="flex items-center justify-center gap-2 rounded-xl border border-brand-blue-deep/20 px-5 py-3 font-semibold text-brand-blue-deep">
                  <User className="h-4 w-4" />
                  Espace client
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
