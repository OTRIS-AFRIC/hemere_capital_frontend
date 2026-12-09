import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { BlogList } from "@/components/site/BlogList";
import { Newsletter } from "@/components/site/Newsletter";
import { fetchPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | HEMERE CAPITAL",
  description: "Publications et actualités patrimoniales : fiscalité, placements, immobilier, transmission.",
};

export default async function BlogPage() {
  const posts = await fetchPosts();
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Publications et actualités patrimoniales"
        tagline="Des repères clairs sur les sujets qui touchent votre patrimoine."
        crumbs={[{ name: "Blog" }]}
      />
      <section className="bg-white px-4 py-20 md:px-8 lg:px-page lg:py-28">
        <div className="mx-auto max-w-7xl space-y-16">
          <p className="max-w-4xl text-lg leading-relaxed text-brand-blue-deep lg:text-xl">
            Fiscalité, placements, immobilier, transmission : nous partageons ici nos analyses et des repères pratiques pour vous
            aider à mieux comprendre les sujets qui touchent votre patrimoine. Ces contenus ont une vocation d&apos;information
            générale et ne constituent pas un conseil personnalisé.
          </p>
          <BlogList posts={posts} />
          <Newsletter />
        </div>
      </section>
    </>
  );
}
