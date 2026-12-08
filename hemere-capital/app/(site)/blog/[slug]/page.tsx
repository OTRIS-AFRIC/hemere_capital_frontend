import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, FileText } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Prose } from "@/components/site/DetailContent";
import { fetchPost, formatDate, isPdf } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await fetchPost((await params).slug);
  return post ? { title: `${post.title} | HEMERE CAPITAL`, description: post.excerpt ?? undefined } : {};
}

export default async function BlogPostPage({ params }: Props) {
  const post = await fetchPost((await params).slug);
  if (!post) notFound();
  const media = post.featured_media;

  return (
    <>
      <PageHero
        eyebrow={[post.theme, formatDate(post.published_at)].filter(Boolean).join(" · ") || "Blog"}
        title={post.title}
        crumbs={[{ name: "Blog", href: "/blog" }, { name: post.title }]}
      />
      <Prose>
        {media && !isPdf(media) && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={media.url} alt={media.alt ?? ""} className="mb-12 w-full rounded-2xl object-cover" />
        )}
        {media && isPdf(media) && (
          <a href={media.url} target="_blank" rel="noopener noreferrer" className="mb-12 inline-flex items-center gap-3 rounded-xl border border-brand-blue-light/40 px-6 py-4 font-semibold text-brand-blue-deep hover:border-brand-yellow-dark">
            <FileText className="h-5 w-5 text-brand-yellow-dark" /> Lire la publication (PDF)
          </a>
        )}
        {/* Contenu rédigé par le cabinet depuis l'espace d'administration */}
        <div
          className="space-y-5 leading-relaxed text-brand-blue-main [&_a]:underline [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-brand-blue-deep [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-brand-blue-deep [&_li]:ml-6 [&_ol]:list-decimal [&_ul]:list-disc"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        <div className="mt-16 flex flex-col gap-6 border-t border-brand-blue-light/25 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm italic text-brand-blue-muted">
            Cet article est publié à titre d&apos;information. Les règles évoquées peuvent évoluer ; elles s&apos;apprécient au
            regard de votre situation personnelle.
          </p>
          <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-blue-deep px-6 py-3 font-semibold text-white hover:bg-brand-blue-main">
            Échanger avec un conseiller <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Prose>
    </>
  );
}
