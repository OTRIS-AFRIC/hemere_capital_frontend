"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { API_URL } from "@/lib/api";
import { cn } from "@/lib/utils";

const SITUATIONS = ["Chef d'entreprise ou dirigeant", "Profession libérale", "Cadre ou salarié", "Retraité", "Résident à l'étranger", "Autre"];
const SUBJECTS = ["Bilan patrimonial", "Fiscalité", "Investissements", "Immobilier", "Retraite", "Transmission", "Cession d'entreprise", "Solutions luxembourgeoises", "Autre"];
const SLOTS = ["Matin", "Midi", "Après-midi", "Fin de journée"];
const SOURCES = ["Recommandation", "Recherche internet", "Réseaux sociaux", "Événement", "Autre"];

const field =
  "h-13 w-full rounded-2xl border border-transparent bg-brand-cream px-5 text-brand-blue-deep outline-none transition-all placeholder:text-brand-blue-muted/60 focus:border-brand-yellow-dark focus:bg-white focus:ring-4 focus:ring-brand-yellow/20";

function Label({ children, required, htmlFor }: { children: React.ReactNode; required?: boolean; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-brand-blue-deep">
      {children}
      {required && <span className="text-brand-yellow-dark"> *</span>}
    </label>
  );
}

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();

    const payload = {
      civility: get("civility"),
      first_name: get("first_name"),
      last_name: get("last_name"),
      email: get("email"),
      phone: get("phone"),
      location: get("location") || null,
      situation: get("situation"),
      subject: get("subject"),
      availability: fd.getAll("slots").map(String),
      source: get("source") || null,
      message: get("message"),
      consent: fd.get("consent") === "on",
    };

    setStatus({ kind: "sending" });
    try {
      const res = await fetch(`${API_URL}/contact-messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        const firstError = body?.errors ? (Object.values(body.errors)[0] as string[])[0] : null;
        throw new Error(firstError ?? body?.message ?? "Une erreur est survenue.");
      }
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({
        kind: "error",
        message:
          err instanceof TypeError
            ? "Le service est momentanément indisponible. Vous pouvez nous écrire à contact@hemere-capital.fr."
            : (err as Error).message,
      });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="flex flex-col items-center rounded-[1.75rem] bg-brand-cream p-12 text-center">
        <CheckCircle2 className="h-12 w-12 text-brand-yellow-dark" />
        <p className="mt-6 text-xl font-semibold text-brand-blue-deep">Merci, votre demande a bien été transmise.</p>
        <p className="mt-3 text-brand-blue-main">Un conseiller reviendra vers vous dans les meilleurs délais pour convenir de votre premier rendez-vous.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <p className="text-sm text-brand-blue-muted">Les champs marqués d&apos;un astérisque sont obligatoires.</p>

      <fieldset>
        <legend className="mb-2 block text-sm font-medium text-brand-blue-deep">
          Vous êtes<span className="text-brand-yellow-dark"> *</span>
        </legend>
        <div className="flex flex-wrap gap-3">
          {["Madame", "Monsieur"].map((c) => (
            <label key={c} className="flex cursor-pointer items-center gap-2 rounded-full border border-brand-blue-deep/15 px-5 py-2.5 text-sm text-brand-blue-main transition-colors has-[:checked]:border-brand-blue-deep has-[:checked]:bg-brand-blue-deep has-[:checked]:text-white has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand-yellow/40">
              <input type="radio" name="civility" value={c} required className="sr-only" /> {c}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Label htmlFor="last_name" required>Nom</Label>
          <input id="last_name" name="last_name" required minLength={2} maxLength={50} autoComplete="family-name" className={field} />
        </div>
        <div>
          <Label htmlFor="first_name" required>Prénom</Label>
          <input id="first_name" name="first_name" required minLength={2} maxLength={50} autoComplete="given-name" className={field} />
        </div>
        <div>
          <Label htmlFor="email" required>E-mail</Label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <Label htmlFor="phone" required>Téléphone</Label>
          <input id="phone" name="phone" type="tel" required minLength={8} maxLength={20} pattern="[\d\s\-\+\(\)]+" autoComplete="tel" className={field} />
        </div>
        <div>
          <Label htmlFor="location">Code postal ou pays de résidence</Label>
          <input id="location" name="location" className={field} />
        </div>
        <div>
          <Label htmlFor="situation" required>Votre situation</Label>
          <select id="situation" name="situation" required defaultValue="" className={field}>
            <option value="" disabled>Sélectionnez</option>
            {SITUATIONS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <Label htmlFor="subject" required>Le sujet de votre demande</Label>
          <select id="subject" name="subject" required defaultValue="" className={field}>
            <option value="" disabled>Sélectionnez</option>
            {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <Label htmlFor="source">Comment avez-vous connu le cabinet ?</Label>
          <select id="source" name="source" defaultValue="" className={field}>
            <option value="">Facultatif</option>
            {SOURCES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 block text-sm font-medium text-brand-blue-deep">Vos disponibilités</legend>
        <div className="flex flex-wrap gap-3">
          {SLOTS.map((s) => (
            <label key={s} className="flex cursor-pointer items-center gap-2 rounded-full border border-brand-blue-deep/15 px-5 py-2.5 text-sm text-brand-blue-main transition-colors has-[:checked]:border-brand-blue-deep has-[:checked]:bg-brand-blue-deep has-[:checked]:text-white has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand-yellow/40">
              <input type="checkbox" name="slots" value={s} className="sr-only" /> {s}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <Label htmlFor="message" required>Votre message</Label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={6}
          placeholder="Précisez votre projet ou vos questions en quelques mots."
          className={cn(field, "h-auto resize-y py-3")}
        />
      </div>

      <label className="flex items-start gap-3 text-sm text-brand-blue-main">
        <input type="checkbox" name="consent" required className="mt-1 accent-brand-blue-deep" />
        <span>
          J&apos;accepte que mes données soient utilisées pour traiter ma demande, conformément à la{" "}
          <Link href="/politique-de-confidentialite" className="underline">politique de confidentialité</Link>.
          <span className="text-brand-yellow-dark"> *</span>
        </span>
      </label>

      {status.kind === "error" && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{status.message}</p>
      )}

      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="group inline-flex items-center gap-3 rounded-full bg-brand-blue-deep py-2 pl-7 pr-2 font-semibold text-white transition-colors hover:bg-brand-blue-main disabled:opacity-60"
      >
        Envoyer ma demande
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-yellow text-brand-blue-deep transition-transform duration-300 group-hover:rotate-12">
          {status.kind === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        </span>
      </button>

      <p className="text-xs leading-relaxed text-brand-blue-muted">
        Les informations recueillies sont utilisées par HEMERE CAPITAL pour répondre à votre demande. Vous disposez d&apos;un droit
        d&apos;accès, de rectification et de suppression de vos données.
      </p>
    </form>
  );
}
