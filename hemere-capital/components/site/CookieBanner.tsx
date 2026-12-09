"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";

const STORAGE_KEY = "hemere-cookie-consent";
const OPEN_EVENT = "hemere:open-cookie-banner";
const CHANGE_EVENT = "hemere:cookie-consent-changed";
/** Le choix est conservé six mois (cf. politique cookies). */
const CONSENT_DURATION_MS = 1000 * 60 * 60 * 24 * 182;

export type CookieConsent = "accepted" | "refused";

export function getCookieConsent(): CookieConsent | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const { value, at } = JSON.parse(raw) as { value: CookieConsent; at: number };
    if (Date.now() - at > CONSENT_DURATION_MS) return null;
    return value;
  } catch {
    return null;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function CookieBanner() {
  // "server" pendant le rendu serveur : le bandeau n'apparaît qu'après hydratation.
  const consent = useSyncExternalStore(subscribe, () => getCookieConsent() ?? "none", () => "server");
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  const choose = (value: CookieConsent) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ value, at: Date.now() }));
    setReopened(false);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  if (consent === "server" || (consent !== "none" && !reopened)) return null;

  return (
    <div role="dialog" aria-label="Gestion des cookies" className="anim-fade-up fixed inset-x-3 bottom-3 z-[60] rounded-[1.75rem] bg-brand-blue-deep p-6 text-white shadow-[0_30px_80px_-20px_rgba(49,62,69,0.6)] sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-md">
      <p className="mb-2 font-accent text-xl italic text-brand-yellow">Vos cookies, votre choix</p>
      <p className="text-sm leading-relaxed text-white/70">
        Nous utilisons des cookies pour assurer le bon fonctionnement du site et, avec votre accord, mesurer sa fréquentation.
        Vous pouvez accepter ou refuser, et modifier votre choix à tout moment.{" "}
        <Link href="/politique-de-confidentialite#cookies" className="text-white underline underline-offset-2 hover:text-brand-yellow">En savoir plus</Link>
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <button onClick={() => choose("refused")} className="flex-1 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10">
          Tout refuser
        </button>
        <button onClick={() => choose("accepted")} className="flex-1 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10">
          Tout accepter
        </button>
      </div>
    </div>
  );
}

export function ManageCookiesButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Gérer mes cookies
    </button>
  );
}
