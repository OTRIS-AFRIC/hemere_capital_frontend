"use client"

import React from "react"
import { Upload, Trash2, Image as ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { mediaService } from "@/services/blogService"
import { Media } from "@/types/blog"

export default function AdminMediaPage() {
  const [mediaList, setMediaList] = React.useState<Media[]>([])
  const [isLoading, setIsLoading] = React.useState(true)
  const [isUploading, setIsUploading] = React.useState(false)

  const fetchUnattachedMedia = React.useCallback(async () => {
    setIsLoading(true)
    try {
      const response = await mediaService.getUnattachedMedia()
      setMediaList(response.data)
    } catch (error) {
      console.error("Erreur récupération médias:", error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  React.useEffect(() => {
    fetchUnattachedMedia()
  }, [fetchUnattachedMedia])

  const handleDirectUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setIsUploading(true)
    try {
      for (let i = 0; i < files.length; i++) {
        const formData = new FormData()
        formData.append("file", files[i])
        formData.append("collection", "general")
        formData.append("alt", files[i].name)
        await mediaService.uploadMedia(formData)
      }
      fetchUnattachedMedia()
    } catch {
      alert("Une erreur est survenue lors du téléversement.")
    } finally {
      setIsUploading(false)
    }
  }

  const handleDeleteMedia = async (id: number) => {
    if (!confirm("Supprimer définitivement ce fichier du stockage ?")) return
    try {
      await mediaService.deleteMedia(id)
      setMediaList(prev => prev.filter(m => m.id !== id))
    } catch {
      alert("Erreur lors de la suppression.")
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-tight">Médiathèque</h2>
          <p className="text-sm text-zinc-500">Stockez et gérez vos visuels globaux non rattachés à un article spécifique.</p>
        </div>

        <label className="bg-brand-blue-deep text-white hover:bg-brand-blue-deep/90 font-bold uppercase tracking-wider text-xs gap-2 py-3 px-4 rounded-xl cursor-pointer flex items-center transition-all">
          <Upload size={14} /> {isUploading ? "Téléversement..." : "Uploader des images"}
          <input type="file" multiple accept="image/*" className="hidden" onChange={handleDirectUpload} disabled={isUploading} />
        </label>
      </div>

      {isLoading ? (
        <div className="p-12 text-center text-xs text-zinc-400 uppercase tracking-widest">Chargement des fichiers...</div>
      ) : mediaList.length === 0 ? (
        <div className="p-12 border border-dashed rounded-2xl text-center text-zinc-400 flex flex-col items-center justify-center gap-2">
          <ImageIcon size={32} className="text-zinc-300" />
          <p className="text-sm font-medium">Aucun média isolé dans la bibliothèque.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {mediaList.map((media) => (
            <div key={media.id} className="group relative aspect-square bg-white dark:bg-zinc-900 rounded-xl overflow-hidden border border-gray-200 dark:border-zinc-800 shadow-xs">
              <img src={media.url} alt={media.alt || "Média"} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-zinc-950/70 opacity-0 group-hover:opacity-100 transition-opacity p-2 flex flex-col justify-between">
                <div className="text-[9px] text-white/60 truncate">{media.mime_type}</div>
                <button 
                  onClick={() => handleDeleteMedia(media.id)}
                  className="self-end p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}