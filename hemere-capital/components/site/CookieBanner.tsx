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
    <div role="dialog" aria-label="Gestion des cookies" className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-3xl rounded-2xl border border-brand-blue-light/30 bg-white p-6 shadow-2xl">
      <p className="text-sm leading-relaxed text-brand-blue-main">
        Nous utilisons des cookies pour assurer le bon fonctionnement du site et, avec votre accord, mesurer sa fréquentation.
        Vous pouvez accepter ou refuser, et modifier votre choix à tout moment.{" "}
        <Link href="/politique-de-confidentialite#cookies" className="underline hover:text-brand-blue-deep">En savoir plus</Link>
      </p>
      <div className="mt-4 flex flex-wrap justify-end gap-3">
        <button onClick={() => choose("refused")} className="rounded-xl border border-brand-blue-deep/20 px-5 py-2.5 text-sm font-semibold text-brand-blue-deep hover:bg-brand-blue-deep/5">
          Tout refuser
        </button>
        <button onClick={() => choose("accepted")} className="rounded-xl border border-brand-blue-deep/20 px-5 py-2.5 text-sm font-semibold text-brand-blue-deep hover:bg-brand-blue-deep/5">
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
