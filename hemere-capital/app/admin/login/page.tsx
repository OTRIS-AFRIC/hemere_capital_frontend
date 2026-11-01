"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { authService } from "@/services/authService"
import { cn } from "@/lib/utils"

export default function AdminLogin() {
  const router = useRouter()
  const [isLoading, setIsLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  // États pour la modale Mot de passe oublié
  const [showForgotModal, setShowForgotModal] = React.useState(false)
  const [forgotEmail, setForgotEmail] = React.useState("")
  const [forgotLoading, setForgotLoading] = React.useState(false)
  const [forgotMessage, setForgotMessage] = React.useState<{ type: "success" | "error"; text: string } | null>(null)

  // Soumission du Login Principal
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    try {
      // Appel du service connecté à Laravel
      await authService.login({ email, password })
      
      // Redirection vers le dashboard admin en cas de succès
      router.push("/admin")
      router.refresh()
    } catch (err: any) {
      setError(err.message || "Identifiants invalides ou accès refusé.")
    } finally {
      setIsLoading(false)
    }
  }

  // Soumission de la demande de réinitialisation
  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!forgotEmail) return

    setForgotLoading(true)
    setForgotMessage(null)

    try {
      const response = await authService.forgotPassword(forgotEmail)
      setForgotMessage({
        type: "success",
        text: response.message || "Lien de réinitialisation envoyé avec succès."
      })
      setForgotEmail("")
    } catch (err: any) {
      setForgotMessage({
        type: "error",
        text: err.message || "Une erreur est survenue lors de l'envoi."
      })
    } finally {
      setForgotLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-brand-blue-deep flex items-center justify-center p-6 relative overflow-hidden">
      
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm z-10"
      >
        {/* Branding */}
        <div className="flex justify-center mb-10">
          <Link href="/">
            <div className="w-24 h-24 relative">
              <Image
                src="/HEMERE logo 200x200px-sRGB.png"
                alt="Héméré Capital"
                fill
                className="object-contain"
              />
            </div>
          </Link>
        </div>

        <Card className="border border-white/5 shadow-2xl bg-brand-blue-light/5 backdrop-blur-md rounded-xl overflow-hidden">
          <CardHeader className="space-y-1 pb-4 pt-8">
            <CardTitle className="text-xl font-bold text-center text-white uppercase tracking-tight">Espace Gestion</CardTitle>
            <p className="text-center text-white text-xs uppercase tracking-widest font-medium">Accès sécurisé réservé</p>
          </CardHeader>
          <CardContent className="px-8 pb-6 pt-4">
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Message d'erreur dynamique API */}
              <AnimatePresence mode="wait">
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-red-500/10 border border-red-500/20 text-red-200 text-xs p-3 rounded-lg flex items-center gap-2"
                  >
                    <AlertCircle size={16} className="shrink-0 text-red-400" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-white ml-1">Identifiant</Label>
                <Input 
                  id="email" 
                  name="email"
                  type="email" 
                  required
                  placeholder="nom@hemere.capital"
                  className="h-11 bg-white/5 border-white/10 focus:border-brand-yellow/50 transition-all text-sm rounded-lg text-white placeholder:text-white/20"
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <Label htmlFor="password" className="text-[10px] font-bold uppercase tracking-widest text-white">Mot de passe</Label>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotMessage(null)
                      setShowForgotModal(true)
                    }}
                    className="text-[10px] text-brand-yellow/80 hover:text-brand-yellow uppercase tracking-wider transition-colors font-medium outline-none"
                  >
                    Oublié ?
                  </button>
                </div>
                <Input 
                  id="password" 
                  name="password"
                  type="password"
                  required
                  className="h-11 bg-white/5 border-white/10 focus:border-brand-yellow/50 transition-all text-sm rounded-lg text-white"
                />
              </div>

              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full h-11 bg-brand-yellow text-brand-blue-deep hover:bg-brand-yellow/90 font-bold rounded-lg shadow-sm text-sm uppercase tracking-wider mt-2 transition-all active:scale-[0.98]"
              >
                {isLoading ? "Authentification..." : "Se connecter"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="p-0">
            <Link 
              href="/" 
              className="w-full py-4 text-center text-[10px] font-bold text-white uppercase tracking-widest hover:bg-white/5 transition-all border-t border-white/5"
            >
              Retour au site
            </Link>
          </CardFooter>
        </Card>

        <p className="mt-8 text-center text-white/40 text-[9px] uppercase tracking-[0.3em]">
          © 2026 Héméré Capital
        </p>
      </motion.div>

      {/* ================= MODALE SÉCURISÉE : MOT DE PASSE OUBLIÉ ================= */}
      <AnimatePresence>
        {showForgotModal && (
          <div className="fixed inset-0 bg-brand-blue-deep/60 backdrop-blur-md flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-brand-blue-deep border border-white/10 w-full max-w-sm rounded-xl p-6 shadow-2xl space-y-4"
            >
              <div>
                <h3 className="text-white text-base font-bold uppercase tracking-wide">Réinitialisation</h3>
                <p className="text-white/60 text-xs mt-1">Saisissez votre e-mail d'administration pour recevoir un lien.</p>
              </div>

              {forgotMessage && (
                <div className={cn(
                  "text-xs p-3 rounded-lg border",
                  forgotMessage.type === "success" 
                    ? "bg-green-500/10 border-green-500/20 text-green-200" 
                    : "bg-red-500/10 border-red-500/20 text-red-200"
                )}>
                  {forgotMessage.text}
                </div>
              )}

              <form onSubmit={handleForgotPassword} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="forgotEmail" className="text-[10px] font-bold uppercase tracking-widest text-white">E-mail de l'administrateur</Label>
                  <Input
                    id="forgotEmail"
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="admin@hemere.capital"
                    className="h-10 bg-white/5 border-white/10 focus:border-brand-yellow/50 text-white placeholder:text-white/20 text-sm rounded-lg"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setShowForgotModal(false)}
                    className="flex-1 h-10 border border-white/10 text-white hover:bg-white/5 text-xs font-bold uppercase tracking-wider rounded-lg"
                  >
                    Fermer
                  </Button>
                  <Button
                    type="submit"
                    disabled={forgotLoading}
                    className="flex-1 h-10 bg-brand-yellow text-brand-blue-deep hover:bg-brand-yellow/90 text-xs font-bold uppercase tracking-wider rounded-lg"
                  >
                    {forgotLoading ? "Envoi..." : "Envoyer"}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}