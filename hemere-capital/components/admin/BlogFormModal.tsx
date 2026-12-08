"use client"

import React from "react"
import { X, Upload, Images, Trash } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { blogService } from "@/services/blogService"
import { Media } from "@/types/blog"
import { BLOG_THEMES } from "@/lib/blog"

interface BlogFormModalProps {
    isOpen: boolean
    onClose: () => void
    postId?: number
    onSuccess: () => void
}

export function BlogFormModal({ isOpen, onClose, postId, onSuccess }: BlogFormModalProps) {
    const [formLoading, setFormLoading] = React.useState(false)
    const [imagePreview, setImagePreview] = React.useState<string | null>(null)

    // États de la galerie photo
    const [existingGallery, setExistingGallery] = React.useState<Media[]>([])
    const [galleryPreviews, setGalleryPreviews] = React.useState<string[]>([])

    // États des inputs
    const [title, setTitle] = React.useState("")
    const [slug, setSlug] = React.useState("")
    const [excerpt, setExcerpt] = React.useState("")
    const [theme, setTheme] = React.useState("")
    const [content, setContent] = React.useState("")
    const [status, setStatus] = React.useState<"draft" | "published">("draft")
    const [publishedAt, setPublishedAt] = React.useState("")

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value
        setTitle(val)
        if (!postId) {
            setSlug(val.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, ""))
        }
    }

    React.useEffect(() => {
        if (isOpen && postId) {
            blogService.getAdminPostById(postId).then((res) => {
                const post = res.data
                setTitle(post.title)
                setSlug(post.slug)
                setExcerpt(post.excerpt || "")
                setTheme(post.theme || "")
                setContent(post.content)
                setStatus(post.status)
                setPublishedAt(post.published_at ? post.published_at.substring(0, 16) : "")
                setImagePreview(post.featured_media?.url || null)
                // Charger la galerie existante retournée par Laravel
                setExistingGallery(post.gallery || post.media?.filter(m => m.collection === "gallery") || [])
                setGalleryPreviews([])
            }).catch(() => alert("Erreur lors du chargement de l'article."))
        } else if (isOpen) {
            setTitle("")
            setSlug("")
            setExcerpt("")
            setTheme("")
            setContent("")
            setStatus("draft")
            setPublishedAt("")
            setImagePreview(null)
            setExistingGallery([])
            setGalleryPreviews([])
        }
    }, [isOpen, postId])

    // Détacher une image existante de la galerie de cet article
    const handleDetachGalleryMedia = async (mediaId: number) => {
        if (!postId || !confirm("Détacher cette image de la galerie ?")) return
        try {
            await blogService.detachMedia(postId, mediaId)
            setExistingGallery(prev => prev.filter(m => m.id !== mediaId))
        } catch {
            alert("Erreur lors du détachement du média.")
        }
    }

    const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setFormLoading(true)

        const formData = new FormData()
        formData.append("title", title)
        formData.append("slug", slug)
        formData.append("excerpt", excerpt)
        formData.append("theme", theme)
        formData.append("content", content)
        formData.append("status", status)
        if (publishedAt) formData.append("published_at", new Date(publishedAt).toISOString())

        // 1. Gestion de l'image à la une
        const fileInput = (e.currentTarget.elements.namedItem("featured_image") as HTMLInputElement)?.files?.[0]
        if (fileInput) formData.append("featured_image", fileInput)

        // 2. Gestion du tableau d'images pour la galerie multiple
        const galleryElement = e.currentTarget.elements.namedItem("gallery_images") as HTMLInputElement;
        const galleryFiles = galleryElement?.files;

        if (galleryFiles && galleryFiles.length > 0) {
            // On boucle sur TOUS les fichiers contenus dans l'input multiple
            Array.from(galleryFiles).forEach((file) => {
                formData.append("gallery_images[]", file); // Conserve bien les crochets [] pour Laravel
            });
        }

        try {
            if (postId) {
                // 1. On ajoute le spoofing pour Laravel
                formData.append("_method", "PUT")

                // 2. IMPORTANT : On appelle updatePost avec l'ID
                await blogService.updatePost(postId, formData)
            } else {
                // Création normale
                await blogService.createPost(formData)
            }
            onSuccess()
            onClose()
        } catch (error: any) {
            alert(error.message || "Erreur de sauvegarde.")
        } finally {
            setFormLoading(false)
        }
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 bg-brand-blue-deep/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 w-full max-w-2xl rounded-2xl p-6 shadow-2xl space-y-4 my-8 max-h-[90vh] overflow-y-auto">

                <div className="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-zinc-800">
                    <h3 className="text-zinc-900 dark:text-zinc-100 text-base font-bold uppercase tracking-wide">
                        {postId ? "Modifier l'article" : "Rédiger un nouvel article"}
                    </h3>
                    <button onClick={onClose} className="text-zinc-400 hover:text-zinc-600 transition-colors"><X size={20} /></button>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="title" className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Titre principal *</Label>
                            <Input id="title" required value={title} onChange={handleTitleChange} className="h-10 text-sm" />
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="slug" className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Slug</Label>
                            <Input id="slug" required value={slug} onChange={(e) => setSlug(e.target.value)} className="h-10 text-sm" />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="excerpt" className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Accroche / Extrait</Label>
                        <Input id="excerpt" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className="h-10 text-sm" />
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="theme" className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Thème</Label>
                        <select id="theme" value={theme} onChange={(e) => setTheme(e.target.value)} className="w-full h-10 text-sm border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 rounded-lg px-2">
                            <option value="">Aucun thème</option>
                            {BLOG_THEMES.map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="content" className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Contenu de l'article *</Label>
                        <textarea id="content" required value={content} onChange={(e) => setContent(e.target.value)} rows={6} className="w-full text-sm border border-gray-200 dark:border-zinc-800 rounded-lg p-3 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 focus:outline-none" />
                    </div>

                    {/* SECTION MEDIAS : UNE & GALERIE */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-gray-50 dark:bg-zinc-950/40 rounded-xl border border-gray-100 dark:border-zinc-800">

                        {/* Image à la une */}
                        <div className="space-y-2">
                            <Label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Image de couverture</Label>
                            <div className="flex flex-col gap-2">
                                <label className="flex items-center gap-2 border border-dashed border-gray-300 dark:border-zinc-700 rounded-lg cursor-pointer h-10 px-3 hover:bg-white transition-colors">
                                    <Upload size={14} className="text-zinc-400" />
                                    <span className="text-xs text-zinc-500">Parcourir...</span>
                                    <input type="file" name="featured_image" accept="image/*" className="hidden" onChange={(e) => {
                                        const file = e.target.files?.[0]
                                        if (file) setImagePreview(URL.createObjectURL(file))
                                    }} />
                                </label>
                                {imagePreview && (
                                    <div className="relative w-full h-24 rounded-lg overflow-hidden border border-gray-200">
                                        <img src={imagePreview} alt="Une" className="w-full h-full object-cover" />
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Images Galerie Multiple */}
                        <div className="space-y-2">
                            <Label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Galerie photo de l'article</Label>
                            <div className="flex flex-col gap-2">
                                <label className="flex items-center gap-2 border border-dashed border-gray-300 dark:border-zinc-700 rounded-lg cursor-pointer h-10 px-3 hover:bg-white transition-colors">
                                    <Images size={14} className="text-zinc-400" />
                                    <span className="text-xs text-zinc-500">Ajouter plusieurs images...</span>
                                    <input type="file" name="gallery_images" multiple accept="image/*" className="hidden" onChange={(e) => {
                                        const files = e.target.files
                                        if (files) {
                                            const arr: string[] = []
                                            for (let i = 0; i < files.length; i++) arr.push(URL.createObjectURL(files[i]))
                                            setGalleryPreviews(arr)
                                        }
                                    }} />
                                </label>

                                {/* Zone d'affichage des images de la galerie */}
                                <div className="grid grid-cols-4 gap-2 max-h-24 overflow-y-auto">
                                    {/* Images existantes sur le serveur */}
                                    {existingGallery.map((media) => (
                                        <div key={media.id} className="relative aspect-square rounded-md overflow-hidden group border border-gray-200 shadow-xs">
                                            <img src={media.url} alt="Galerie" className="w-full h-full object-cover" />
                                            <button type="button" onClick={() => handleDetachGalleryMedia(media.id)} className="absolute inset-0 bg-red-600/80 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
                                                <Trash size={12} />
                                            </button>
                                        </div>
                                    ))}
                                    {/* Aperçus locaux avant validation de l'upload */}
                                    {galleryPreviews.map((url, idx) => (
                                        <div key={idx} className="relative aspect-square rounded-md overflow-hidden border border-brand-yellow">
                                            <img src={url} alt="Aperçu local" className="w-full h-full object-cover opacity-60" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="status" className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Statut éditorial</Label>
                            <select id="status" value={status} onChange={(e) => setStatus(e.target.value as any)} className="w-full h-10 text-sm border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 rounded-lg px-2">
                                <option value="draft">Brouillon (Masqué)</option>
                                <option value="published">Publié (En ligne)</option>
                            </select>
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="published_at" className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Date de publication</Label>
                            <Input id="published_at" type="datetime-local" value={publishedAt} onChange={(e) => setPublishedAt(e.target.value)} className="h-10 text-sm" />
                        </div>
                    </div>

                    <div className="flex gap-3 justify-end pt-4 border-t border-gray-100 dark:border-zinc-800">
                        <Button type="button" variant="ghost" onClick={onClose} className="h-10 px-5 text-xs font-bold uppercase tracking-wider">Annuler</Button>
                        <Button type="submit" disabled={formLoading} className="h-10 px-5 bg-brand-blue-deep text-white hover:bg-brand-blue-deep/90 font-bold uppercase tracking-wider text-xs">
                            {formLoading ? "Enregistrement..." : "Sauvegarder"}
                        </Button>
                    </div>
                </form>

            </div>
        </div>
    )
}