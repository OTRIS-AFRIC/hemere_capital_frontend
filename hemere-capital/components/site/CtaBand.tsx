import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CtaBand({
  title = "Échangeons sur votre situation",
  text = "Un premier entretien, sans engagement et sans frais, pour comprendre vos objectifs et vous présenter notre méthode de travail.",
  label = "Prendre rendez-vous",
}: {
  title?: string;
  text?: string;
  label?: string;
}) {
  return (
    <section className="bg-brand-blue-main px-4 py-20 md:px-8 lg:px-page">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-white lg:text-3xl">{title}</h2>
          <p className="mt-3 text-white/70">{text}</p>
        </div>
        <Link href="/contact" className="btn-primary inline-flex shrink-0 items-center gap-2 rounded-xl">
          {label}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
