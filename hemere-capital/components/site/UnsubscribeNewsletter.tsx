"use client";

import { useState } from "react";
import { API_URL } from "@/lib/api";

export function UnsubscribeNewsletter({ token }: { token: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function unsubscribe() {
    setState("sending");
    try {
      const res = await fetch(`${API_URL}/newsletter/unsubscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ token }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (!token) return <p className="text-brand-blue-main">Ce lien de désinscription n&apos;est pas valide.</p>;
  if (state === "done") return <p role="status" className="text-lg text-brand-blue-deep">Votre désinscription a bien été prise en compte.</p>;

  return (
    <div className="space-y-6">
      <p className="text-lg text-brand-blue-main">
        Vous ne souhaitez plus recevoir les publications patrimoniales de HEMERE CAPITAL ?
      </p>
      <button
        onClick={unsubscribe}
        disabled={state === "sending"}
        className="rounded-full bg-brand-blue-deep px-8 py-3.5 font-semibold text-white transition-colors hover:bg-brand-blue-main disabled:opacity-60"
      >
        Me désinscrire
      </button>
      {state === "error" && (
        <p role="alert" className="text-sm text-red-700">
          La désinscription n&apos;a pas pu être effectuée. Écrivez-nous à contact@hemere-capital.fr.
        </p>
      )}
    </div>
  );
}
