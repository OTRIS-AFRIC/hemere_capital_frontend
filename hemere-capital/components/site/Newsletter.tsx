"use client";

import { useState } from "react";
import Link from "next/link";
import { API_URL } from "@/lib/api";

export function Newsletter() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    setState("sending");
    try {
      const res = await fetch(`${API_URL}/newsletter/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, consent: true }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="rounded-[2rem] bg-brand-blue-deep p-8 text-white lg:rounded-[2.5rem] lg:p-14">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-yellow">Recevoir nos publications patrimoniales</p>
      <p className="mt-4 max-w-xl text-white/75">
        Abonnez-vous à notre lettre d&apos;information pour suivre l&apos;actualité fiscale, financière et patrimoniale.
      </p>
      {state === "done" ? (
        <p role="status" className="mt-8 rounded-2xl bg-white/10 p-4 text-sm">
          Merci, votre inscription est bien enregistrée. Vous pouvez vous désinscrire à tout moment grâce au lien présent dans chaque envoi.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">Votre adresse e-mail</label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              placeholder="Votre adresse e-mail *"
              className="h-13 flex-1 rounded-full border border-white/20 bg-white/5 px-6 text-white outline-none placeholder:text-white/40 focus:border-brand-yellow"
            />
            <button type="submit" disabled={state === "sending"} className="h-13 rounded-full bg-brand-yellow px-8 font-semibold text-brand-blue-deep transition-colors hover:bg-brand-yellow-dark disabled:opacity-60">
              S&apos;inscrire
            </button>
          </div>
          <label className="flex items-start gap-3 text-sm text-white/70">
            <input type="checkbox" required className="mt-1 accent-brand-yellow" />
            <span>
              J&apos;accepte de recevoir les publications de HEMERE CAPITAL et j&apos;ai pris connaissance de la{" "}
              <Link href="/politique-de-confidentialite" className="underline">politique de confidentialité</Link>. *
            </span>
          </label>
          {state === "error" && (
            <p role="alert" className="text-sm text-red-300">L&apos;inscription n&apos;a pas pu être enregistrée. Merci de réessayer plus tard.</p>
          )}
        </form>
      )}
    </div>
  );
}
