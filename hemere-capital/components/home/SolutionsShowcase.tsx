"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type ShowcaseItem = { slug: string; name: string; title: string; count: number; image: string };

export function SolutionsShowcase({ items }: { items: ShowcaseItem[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-4 lg:h-[520px] lg:flex-row">
      {items.map((item, i) => {
        const isActive = active === i;
        return (
          <Link
            key={item.slug}
            href={`/nos-solutions/${item.slug}`}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className={cn(
              "group relative h-72 overflow-hidden rounded-[1.75rem] transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-auto",
              isActive ? "lg:grow-[3]" : "lg:grow",
            )}
            style={{ flexBasis: 0 }}
          >
            <Image
              src={item.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={cn("object-cover transition-transform duration-1000", isActive ? "scale-100" : "scale-110")}
            />
            <div
              className={cn(
                "absolute inset-0 transition-colors duration-700",
                isActive ? "bg-gradient-to-t from-brand-blue-deep/90 via-brand-blue-deep/30 to-transparent" : "bg-brand-blue-deep/70",
              )}
            />
            <div className="absolute inset-0 flex flex-col justify-between p-7">
              <span className="self-start rounded-full border border-white/30 px-3 py-1 text-xs text-white/80">
                {item.count} solutions
              </span>
              <div>
                <h3 className="text-xl font-semibold text-white lg:text-2xl">{item.name}</h3>
                <p
                  className={cn(
                    "mt-3 max-w-md font-accent text-lg leading-snug text-white/85 transition-all duration-700",
                    isActive ? "opacity-100" : "lg:pointer-events-none lg:opacity-0",
                  )}
                >
                  {item.title}
                </p>
              </div>
            </div>
            <span className="absolute top-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-brand-blue-deep transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
