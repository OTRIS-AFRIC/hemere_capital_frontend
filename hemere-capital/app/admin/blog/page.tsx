"use client"

import React from "react"
import { Plus, Edit2, Trash2, Eye, FileText } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { blogService } from "@/services/blogService"
import { BlogPost } from "@/types/blog"
import { BlogFormModal } from "@/components/admin/BlogFormModal"
import { cn } from "@/lib/utils"

export default function AdminBlogPage() {
  const [posts, setPosts] = React.useState<BlogPost[]>([])
  const [isLoading, setIsLoading] = React.useState(true)
  const [isModalOpen, setIsModalOpen] = React.useState(false)
  const [selectedPostId, setSelectedPostId] = React.useState<number | undefined>(undefined)

  // Charger les articles depuis Laravel
  const fetchPosts = React.useCallback(async () => {
    setIsLoading(true)
    try {
      const response = await blogService.getAdminPosts()
      setPosts(response.data)
    } catch (error) {
      console.error("Erreur lors de la récupération des articles:", error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  React.useEffect(() => {
    fetchPosts()
  }, [fetchPosts])

  // Supprimer un article
  const handleDelete = async (id: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cet article ainsi que ses médias ?")) return

    try {
      await blogService.deletePost(id)
      setPosts((prev) => prev.filter((post) => post.id !== id))
    } catch (error) {
      alert("Une erreur est survenue lors de la suppression.")
    }
  }

  const openCreateModal = () => {
    setSelectedPostId(undefined)
    setIsModalOpen(true)
  }

  const openEditModal = (id: number) => {
    setSelectedPostId(id)
    setIsModalOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* En-tête de page */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-tight">Gestion du Blog</h2>
          <p className="text-sm text-zinc-500">Publiez et éditez vos guides patrimoniaux et articles d'actualité.</p>
        </div>
        <Button
          onClick={openCreateModal}
          className="bg-brand-yellow text-brand-blue-deep hover:bg-brand-yellow/90 font-bold uppercase tracking-wider text-xs gap-2 py-5 px-4 rounded-xl"
        >
          <Plus size={16} /> Écrire un article
        </Button>
      </div>

      {/* Liste des articles sous forme de tableau */}
      <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-12 flex flex-col items-center justify-center gap-3">
            <div className="w-6 h-6 border-2 border-brand-blue-deep/20 border-t-brand-blue-deep rounded-full animate-spin" />
            <p className="text-xs text-zinc-400 uppercase tracking-widest">Chargement des articles...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="p-12 text-center text-zinc-500 flex flex-col items-center justify-center gap-2">
            <FileText size={32} className="text-zinc-300" />
            <p className="text-sm font-medium">Aucun article pour le moment.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-900/50">
                  <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Article</th>
                  <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Statut</th>
                  <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Auteur</th>
                  <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Date de pub.</th>
                  <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-zinc-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-zinc-800">
                {posts.map((post) => (
                  <tr key={post.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-900/40 transition-colors">
                    {/* Image + Titre */}
                    <td className="p-4 flex items-center gap-4 max-w-sm">
                      <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-zinc-800 relative overflow-hidden shrink-0 border border-gray-200/50">
                        {post.featured_media?.url ? (
                          <img src={post.featured_media.url} alt={post.title} className=" w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-brand-blue-deep/5 text-brand-blue-deep"><FileText size={16} /></div>
                        )}
                      </div>
                      <div className="truncate">
                        <p className="text-sm font-bold text-zinc-800 dark:text-zinc-200 truncate">{post.title}</p>
                        <p className="text-xs text-zinc-400 truncate">/{post.slug}</p>
                      </div>
                    </td>

                    {/* Badge Statut */}
                    <td className="p-4">
                      <span className={cn(
                        "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        post.status === "published"
                          ? "bg-green-500/10 text-green-600 border border-green-500/10"
                          : "bg-amber-500/10 text-amber-600 border border-amber-500/10"
                      )}>
                        {post.status === "published" ? "Publié" : "Brouillon"}
                      </span>
                    </td>

                    {/* Auteur */}
                    <td className="p-4 text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                      {post.author?.name || "Héméré Capital"}
                    </td>

                    {/* Date */}
                    <td className="p-4 text-xs text-zinc-500">
                      {post.published_at ? new Date(post.published_at).toLocaleDateString("fr-FR") : "-"}
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-right space-x-1 whitespace-nowrap">
                      {post.status === "published" && (
                        <a href={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer" className="inline-flex p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors">
                          <Eye size={16} />
                        </a>
                      )}
                      <button onClick={() => openEditModal(post.id)} className="p-2 text-zinc-400 hover:text-brand-blue-deep dark:hover:text-white transition-colors">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => handleDelete(post.id)} className="p-2 text-zinc-400 hover:text-red-500 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modale de traitement de formulaire (Création / Édition) */}
      <BlogFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        postId={selectedPostId}
        onSuccess={fetchPosts}
      />
    </div>
  )
}