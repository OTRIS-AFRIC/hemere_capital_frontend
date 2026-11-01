"use client"

import React from "react"
import Link from "next/link"
import { Calendar, ArrowRight, Eye } from "lucide-react"
import { blogService } from "@/services/blogService"
import { BlogPost } from "@/types/blog"

export function BlogList() {
  const [posts, setPosts] = React.useState<BlogPost[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
  const loadPublicPosts = async () => {
    try {
      // 1. Appelle ta méthode publique (qui liste les articles avec status = published)
      const response = await blogService.getPublicPosts(); // Ajuste le nom selon ton blogService (ex: getPublicPosts)
      setPosts(response.data);
    } catch (error) {
      console.error("Erreur lors du chargement des articles publics:", error);
    } finally {
      setLoading(false);
    }
  };

  loadPublicPosts();
}, []);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center text-zinc-500">
        Chargement des articles...
      </div>
    )
  }

  const featuredPost = posts[0]
  const remainingPosts = posts.slice(1)

  return (
    <div className="max-w-6xl mx-auto px-4 py-24 lg:py-32 space-y-16 relative overflow-hidden">
      {/* Header */}
      <div className="space-y-4 max-w-2xl">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          Notre Blog & Actualités
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg">
          Découvrez nos derniers articles, tutoriels et partages d'expérience.
        </p>
      </div>

      {/* 1. Article mis en avant (Featured) */}
      {featuredPost && (
        <div className="group relative grid grid-cols-1 md:grid-cols-2 gap-8 bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
          <div className="relative aspect-[16/10] md:aspect-auto h-full min-h-[300px] bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
            <img 
              src={featuredPost.featured_media?.url || "/placeholder-blog.jpg"} 
              alt={featuredPost.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
          <div className="p-8 flex flex-col justify-center space-y-4">
            <div className="flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {featuredPost.published_at ? new Date(featuredPost.published_at).toLocaleDateString("fr-FR", { dateStyle: "long" }) : "Récemment"}
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight leading-tight group-hover:text-brand-blue-deep transition-colors">
              <Link href={`/blog/${featuredPost.slug}`}>
                {featuredPost.title}
              </Link>
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm line-clamp-3 leading-relaxed">
              {featuredPost.excerpt || "Découvrez le contenu de cet article complet sur notre plateforme."}
            </p>
            <div className="pt-2">
              <Link href={`/blog/${featuredPost.slug}`} className="inline-flex items-center gap-2 text-sm font-bold text-zinc-900 dark:text-zinc-100 hover:gap-3 transition-all">
                Lire l'article <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* 2. Grille du reste des articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {remainingPosts.map((post) => (
          <article key={post.id} className="group flex flex-col bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow">
            <div className="relative aspect-[16/10] bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
              <img 
                src={post.featured_media?.url || "/placeholder-blog.jpg"} 
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-6 flex flex-col flex-1 space-y-3">
              <div className="text-xs text-zinc-500 flex items-center gap-1">
                <Calendar size={12} />
                {post.published_at ? new Date(post.published_at).toLocaleDateString("fr-FR") : "Récemment"}
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 line-clamp-2 leading-snug group-hover:text-brand-blue-deep transition-colors">
                <Link href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-xs line-clamp-2 flex-1 leading-relaxed">
                {post.excerpt}
              </p>
              <div className="pt-2 border-t border-zinc-50 dark:border-zinc-800/60 flex justify-between items-center">
                <Link href={`/blog/${post.slug}`} className="text-xs font-bold text-zinc-900 dark:text-zinc-200 inline-flex items-center gap-1">
                  En savoir plus <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}