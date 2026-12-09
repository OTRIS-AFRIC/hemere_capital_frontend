"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type ProductIndexItem = { href: string; name: string; text: string; image: string };

/**
 * Index éditorial : liste numérotée à gauche, image fixe à droite qui suit la ligne survolée.
 */
export function ProductIndex({ items }: { items: ProductIndexItem[] }) {
  const [active, setActive] = useState(0);
  const images = [...new Set(items.map((i) => i.image))];

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <ol className="border-t border-brand-blue-deep/15 lg:col-span-7">
        {items.map((it, i) => (
          <li key={it.href} className="border-b border-brand-blue-deep/15">
            <Link
              href={it.href}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[2rem_1fr_auto] items-start gap-3 py-6 sm:gap-4 sm:py-7 sm:grid-cols-[3.5rem_1fr_auto]"
            >
              <span className={cn("pt-1 font-accent text-lg transition-colors", active === i ? "text-brand-yellow-dark" : "text-brand-blue-muted")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block text-xl font-semibold tracking-tight text-brand-blue-deep transition-transform duration-300 group-hover:translate-x-1.5 sm:text-2xl">
                  {it.name}
                </span>
                <span className="mt-2 block max-w-xl text-[0.95rem] leading-relaxed text-brand-blue-main first-letter:uppercase">{it.text}</span>
              </span>
              <span
                className={cn(
                  "mt-0.5 flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300",
                  active === i
                    ? "rotate-45 border-brand-blue-deep bg-brand-blue-deep text-white"
                    : "border-brand-blue-deep/20 text-brand-blue-deep",
                )}
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-32">
          <div className="relative aspect-[4/5] max-h-[calc(100vh-10rem)] w-full overflow-hidden rounded-[2rem] bg-brand-cream">
          {images.map((src) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              sizes="40vw"
              className={cn(
                "object-cover transition-all duration-700 ease-out",
                items[active].image === src ? "scale-100 opacity-100" : "scale-110 opacity-0",
              )}
            />
          ))}
          <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/85 px-5 py-4 backdrop-blur-md">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-blue-muted">
              {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
            <p className="mt-1 font-semibold text-brand-blue-deep">{items[active].name}</p>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
