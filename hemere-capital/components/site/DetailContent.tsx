import { AlertTriangle, Check } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import type { Block, DetailPage, Item } from "@/lib/site";
import { cn } from "@/lib/utils";

export const anchorId = (title: string) =>
  title
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Conteneur de lecture : colonne de texte centrée, typographie aérée. */
export function Prose({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("bg-white px-4 py-16 md:px-8 lg:px-page lg:py-24", className)}>
      <div className="mx-auto max-w-4xl">{children}</div>
    </section>
  );
}

export function SectionTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="mb-5 scroll-mt-32 text-2xl font-semibold tracking-tight text-brand-blue-deep lg:text-[1.75rem]">
      {children}
    </h2>
  );
}

export function ItemList({ items, dark = false }: { items: Item[]; dark?: boolean }) {
  return (
    <ul className={cn("divide-y", dark ? "divide-white/10" : "divide-brand-blue-deep/10")}>
      {items.map((it, i) => (
        <li key={i} className={cn("flex gap-4 py-4 leading-relaxed", dark ? "text-white/70" : "text-brand-blue-main")}>
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow-dark" />
          <span>
            {it.label && (
              <strong className={cn("font-semibold", dark ? "text-white" : "text-brand-blue-deep")}>{it.label} : </strong>
            )}
            {it.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function BlockView({ block }: { block: Block }) {
  return (
    <FadeIn className="space-y-4">
      {block.title && <SectionTitle id={anchorId(block.title)}>{block.title}</SectionTitle>}
      {block.text && <p className="text-[1.05rem] leading-relaxed text-brand-blue-main">{block.text}</p>}
      {block.items && <ItemList items={block.items} />}
      {block.table && (
        <div className="overflow-x-auto rounded-2xl border border-brand-blue-deep/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand-cream text-brand-blue-deep">
              <tr>
                <th className="px-5 py-4 font-semibold">Finalité</th>
                <th className="px-5 py-4 font-semibold">Fondement</th>
              </tr>
            </thead>
            <tbody>
              {block.table.map((r) => (
                <tr key={r.purpose} className="border-t border-brand-blue-deep/10">
                  <td className="px-5 py-4 text-brand-blue-deep">{r.purpose}</td>
                  <td className="px-5 py-4 text-brand-blue-main">{r.basis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {block.after?.map((p, i) => (
        <p key={i} className="text-[1.05rem] leading-relaxed text-brand-blue-main">{p}</p>
      ))}
    </FadeIn>
  );
}

export function Warning({ title = "Ce qu'il faut savoir", text }: { title?: string; text: string }) {
  return (
    <aside id={anchorId(title)} className="flex scroll-mt-32 gap-4 rounded-[1.75rem] bg-brand-cream p-7">
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow-dark" />
      <div>
        <p className="mb-2 font-semibold text-brand-blue-deep">{title}</p>
        <p className="text-sm leading-relaxed text-brand-blue-main">{text}</p>
      </div>
    </aside>
  );
}

/** Titres des sections d'une page de détail, pour le sommaire. */
export function sectionsOf(page: DetailPage): string[] {
  return [
    ...page.blocks.map((b) => b.title).filter((t): t is string => !!t),
    ...(page.forWhom ? ["Pour qui ?"] : []),
    ...(page.interventions ? ["Nous intervenons notamment sur"] : []),
    ...(page.accompaniment ? ["Notre accompagnement"] : []),
    ...(page.warning ? ["Ce qu'il faut savoir"] : []),
  ];
}

/** Rendu complet d'une page de détail (objectif, solution, page focus). */
export function DetailContent({ page, showIntro = true }: { page: DetailPage; showIntro?: boolean }) {
  return (
    <div className="space-y-16">
      {showIntro && page.intro && (
        <FadeIn>
          <p className="text-xl leading-relaxed text-brand-blue-deep lg:text-2xl lg:leading-relaxed">{page.intro}</p>
        </FadeIn>
      )}

      {page.blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}

      {page.forWhom && (
        <FadeIn>
          <div id={anchorId("Pour qui ?")} className="scroll-mt-32 rounded-[1.75rem] bg-brand-blue-deep p-8 lg:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-yellow">Pour qui ?</p>
            <p className="mt-4 font-accent text-xl leading-snug text-white lg:text-2xl">{page.forWhom}</p>
          </div>
        </FadeIn>
      )}

      {page.interventions && (
        <FadeIn>
          <SectionTitle id={anchorId("Nous intervenons notamment sur")}>Nous intervenons notamment sur</SectionTitle>
          <div className="flex flex-wrap gap-3">
            {page.interventions.map((t) => (
              <span key={t} className="inline-flex items-center gap-2 rounded-full border border-brand-blue-deep/15 px-4 py-2.5 text-sm text-brand-blue-main">
                <Check className="h-4 w-4 shrink-0 text-brand-yellow-dark" />
                <span className="first-letter:uppercase">{t}</span>
              </span>
            ))}
          </div>
        </FadeIn>
      )}

      {page.accompaniment && (
        <FadeIn>
          <SectionTitle id={anchorId("Notre accompagnement")}>Notre accompagnement</SectionTitle>
          <ol className="relative mt-8">
            <span className="absolute top-2 bottom-2 left-[1.15rem] w-px bg-brand-yellow-dark/50" aria-hidden />
            {page.accompaniment.map((t, i) => (
              <li key={i} className="relative pb-7 pl-16 last:pb-0">
                <span className="absolute top-0 left-0 flex h-[2.3rem] w-[2.3rem] items-center justify-center rounded-full border border-brand-yellow-dark bg-white font-accent text-brand-blue-deep">
                  {i + 1}
                </span>
                <p className="pt-1.5 leading-relaxed text-brand-blue-main first-letter:uppercase">{t}</p>
              </li>
            ))}
          </ol>
        </FadeIn>
      )}

      {page.warning && <Warning text={page.warning} />}
    </div>
  );
}

/**
 * Mise en page des pages de détail : sommaire fixe à gauche (grand écran), contenu à droite.
 */
export function DetailLayout({ page, children }: { page: DetailPage; children?: React.ReactNode }) {
  const sections = sectionsOf(page);
  return (
    <section className="bg-white px-4 py-16 md:px-8 lg:px-page lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        {sections.length > 2 && (
          <nav aria-label="Sommaire" className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-32">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-brand-blue-muted">Sommaire</p>
              <ol className="space-y-1 border-l border-brand-blue-deep/10">
                {sections.map((s) => (
                  <li key={s}>
                    <a
                      href={`#${anchorId(s)}`}
                      className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-brand-blue-muted transition-colors hover:border-brand-yellow-dark hover:text-brand-blue-deep"
                    >
                      {s}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
        )}
        <div className={cn(sections.length > 2 ? "lg:col-span-8 lg:col-start-5" : "lg:col-span-8 lg:col-start-3")}>
          <DetailContent page={page} />
          {children}
        </div>
      </div>
    </section>
  );
}
