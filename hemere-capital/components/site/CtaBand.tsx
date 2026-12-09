import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { cn } from "@/lib/utils";

/** Carte d'appel à l'action, identique à celle de l'accueil. */
export function CtaBand({
  title = "Échangeons sur",
  accent = "votre situation",
  text = "Un premier entretien, sans engagement et sans frais, pour comprendre votre situation et vos objectifs et vous présenter notre méthode de travail.",
  label = "Prendre rendez-vous",
  className,
}: {
  title?: string;
  accent?: string;
  text?: string;
  label?: string;
  className?: string;
}) {
  return (
    <section className={cn("bg-brand-cream px-4 py-14 md:px-8 lg:px-page lg:py-20", className)}>
      <FadeIn className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-brand-blue-deep px-6 py-11 text-center lg:px-16 lg:py-14">
        <h2 className="relative text-2xl font-semibold text-white lg:text-[2.1rem]">
          {title} <span className="font-accent font-normal italic text-white">{accent}</span>
        </h2>
        <p className="relative mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-balance text-white/70">{text}</p>
        <Link
          href="/contact"
          className="group relative mt-7 inline-flex items-center gap-3 rounded-full bg-white py-2 pr-2 pl-7 font-medium text-brand-blue-deep transition-colors hover:bg-brand-cream"
        >
          {label}
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue-deep text-white transition-transform duration-500 group-hover:rotate-[-45deg]">
            <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </FadeIn>
    </section>
  );
}
