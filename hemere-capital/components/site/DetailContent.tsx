import { AlertTriangle, Check, Users } from "lucide-react";
import type { Block, DetailPage, Item } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Conteneur de lecture : colonne de texte centrée, typographie aérée. */
export function Prose({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("px-4 py-16 md:px-8 lg:px-page lg:py-24", className)}>
      <div className="mx-auto max-w-4xl">{children}</div>
    </section>
  );
}

export function SectionTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="mb-5 scroll-mt-32 text-xl font-semibold text-brand-blue-deep lg:text-2xl">
      <span className="mr-3 inline-block h-[2px] w-6 align-middle bg-brand-yellow-dark" />
      {children}
    </h2>
  );
}

export function ItemList({ items }: { items: Item[] }) {
  return (
    <ul className="space-y-3">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3 leading-relaxed text-brand-blue-main">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow-dark" />
          <span>
            {it.label && <strong className="font-semibold text-brand-blue-deep">{it.label} : </strong>}
            {it.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function BlockView({ block }: { block: Block }) {
  return (
    <div className="space-y-4">
      {block.title && <SectionTitle>{block.title}</SectionTitle>}
      {block.text && <p className="leading-relaxed text-brand-blue-main">{block.text}</p>}
      {block.items && <ItemList items={block.items} />}
      {block.table && (
        <div className="overflow-x-auto rounded-xl border border-brand-blue-light/30">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand-blue-deep text-white">
              <tr>
                <th className="px-5 py-3 font-semibold">Finalité</th>
                <th className="px-5 py-3 font-semibold">Fondement</th>
              </tr>
            </thead>
            <tbody>
              {block.table.map((r) => (
                <tr key={r.purpose} className="border-t border-brand-blue-light/20">
                  <td className="px-5 py-3 text-brand-blue-deep">{r.purpose}</td>
                  <td className="px-5 py-3 text-brand-blue-main">{r.basis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {block.after?.map((p, i) => (
        <p key={i} className="leading-relaxed text-brand-blue-main">{p}</p>
      ))}
    </div>
  );
}

export function Warning({ title = "Ce qu'il faut savoir", text }: { title?: string; text: string }) {
  return (
    <aside className="flex gap-4 rounded-2xl border border-brand-yellow-dark/40 bg-brand-yellow/15 p-6">
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue-main" />
      <div>
        <p className="mb-1 font-semibold text-brand-blue-deep">{title}</p>
        <p className="text-sm leading-relaxed text-brand-blue-main">{text}</p>
      </div>
    </aside>
  );
}

/** Rendu complet d'une page de détail (objectif, solution, page focus). */
export function DetailContent({ page, showIntro = true }: { page: DetailPage; showIntro?: boolean }) {
  return (
    <div className="space-y-14">
      {showIntro && page.intro && (
        <p className="text-lg leading-relaxed text-brand-blue-deep lg:text-xl">{page.intro}</p>
      )}

      {page.blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}

      {page.forWhom && (
        <div className="flex gap-4 rounded-2xl bg-brand-blue-deep/[0.04] p-6">
          <Users className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow-dark" />
          <div>
            <p className="mb-1 font-semibold text-brand-blue-deep">Pour qui ?</p>
            <p className="leading-relaxed text-brand-blue-main">{page.forWhom}</p>
          </div>
        </div>
      )}

      {page.interventions && (
        <div>
          <SectionTitle>Nous intervenons notamment sur</SectionTitle>
          <div className="grid gap-3 sm:grid-cols-2">
            {page.interventions.map((t) => (
              <div key={t} className="flex gap-3 rounded-xl border border-brand-blue-light/25 p-4 text-sm text-brand-blue-main">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow-dark" />
                <span className="first-letter:uppercase">{t}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {page.accompaniment && (
        <div>
          <SectionTitle>Notre accompagnement</SectionTitle>
          <ol className="space-y-3">
            {page.accompaniment.map((t, i) => (
              <li key={i} className="flex gap-4 text-brand-blue-main">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-blue-deep text-xs font-bold text-brand-yellow">
                  {i + 1}
                </span>
                <span className="pt-0.5 leading-relaxed first-letter:uppercase">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {page.warning && <Warning text={page.warning} />}
    </div>
  );
}
