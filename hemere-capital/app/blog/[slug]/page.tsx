"use client"

import React from "react"
import { useParams } from "next/navigation" // <-- Importation du hook officiel
import { Calendar, ChevronLeft, Image as ImageIcon } from "lucide-react"
import Link from "next/link"
import { blogService } from "@/services/blogService"
import { BlogPost } from "@/types/blog"

export default function BlogPostPage() {
  // useParams() extrait directement les variables de l'URL de manière synchrone et propre
  const params = useParams()
  const slug = params?.slug as string

  const [post, setPost] = React.useState<BlogPost | null>(null)
  const [loading, setLoading] = React.useState(true)
  const [activeLightbox, setActiveLightbox] = React.useState<string | null>(null)

  React.useEffect(() => {
  if (!slug) return

  const fetchPost = async () => {
    try {
      setLoading(true)
      
      // Appel de la méthode publique existante avec le slug
      const response = await blogService.getPublicPostBySlug(slug)
      
      // Extraction sécurisée des données (gestion de l'enveloppe data de Laravel)
      if (response && response.data) {
        setPost((response.data as any).data || response.data)
      }
    } catch (error) {
      console.error("Erreur lors de la récupération de l'article public :", error)
      setPost(null)
    } finally {
      setLoading(false)
    }
  }

  fetchPost()
}, [slug])

  if (loading) return <div className="text-center py-20 text-zinc-500 uppercase tracking-widest text-xs">Chargement de l'article...</div>
  if (!post) return <div className="text-center py-20 text-red-500 font-medium">Article introuvable.</div>

  const gallery = post.gallery || post.media?.filter(m => m.collection === "gallery") || []

  return (
    <article className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      {/* Bouton Retour */}
      <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
        <ChevronLeft size={16} /> Retour aux articles
      </Link>

      {/* En-tête de l'article */}
      <div className="space-y-4 text-center md:text-left">
        <div className="flex items-center justify-center md:justify-start gap-2 text-xs text-zinc-500">
          <Calendar size={14} />
          {post.published_at ? new Date(post.published_at).toLocaleDateString("fr-FR", { dateStyle: "long" }) : "Date inconnue"}
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 font-medium border-l-4 border-brand-blue-deep pl-4 italic">
            {post.excerpt}
          </p>
        )}
      </div>

      {/* Image de Couverture Principale */}
      <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800">
        <img 
          src={post.featured_media?.url || "/placeholder-blog.jpg"} 
          alt={post.title} 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Contenu textuel principal */}
      <div className="prose prose-zinc dark:prose-invert max-w-none pt-4 text-zinc-800 dark:text-zinc-200 leading-relaxed text-base whitespace-pre-line">
        {post.content}
      </div>

      {/* SECTION GALERIE PHOTO */}
      {gallery.length > 0 && (
        <div className="pt-10 border-t border-zinc-100 dark:border-zinc-800 space-y-4">
          <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100 font-bold text-lg">
            <ImageIcon size={20} className="text-zinc-400" />
            <h3>Galerie d'images</h3>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {gallery.map((media) => (
              <div 
                key={media.id} 
                onClick={() => setActiveLightbox(media.url)}
                className="relative aspect-square rounded-xl overflow-hidden border border-zinc-100 dark:border-zinc-800 cursor-zoom-in group shadow-xs hover:shadow-md transition-all"
              >
                <img 
                  src={media.url} 
                  alt="Illustration galerie" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox / Visionneuse plein écran */}
      {activeLightbox && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setActiveLightbox(null)}
        >
          <div className="relative max-w-5xl max-h-[90vh]">
            <img src={activeLightbox} alt="Plein écran" className="rounded-lg object-contain max-h-[85vh] mx-auto shadow-2xl" />
            <p className="text-center text-zinc-400 text-xs pt-3">Cliquez n'importe où pour fermer</p>
          </div>
        </div>
      )}
    </article>
  )
}