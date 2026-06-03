"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"

export default function AdminLogin() {
  const [isLoading, setIsLoading] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simple demo redirect
    setTimeout(() => {
      localStorage.setItem("hemere_admin_auth", "true")
      setIsLoading(false)
      window.location.href = "/admin"
    }, 800)
  }

  return (
    <div className="min-h-screen bg-brand-blue-deep flex items-center justify-center p-6">
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-sm"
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
            <p className="text-center text-white/40 text-xs uppercase tracking-widest font-medium">Accès sécurisé réservé</p>
          </CardHeader>
          <CardContent className="px-8 pb-8 pt-4">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-1">Identifiant</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="nom@hemere.com"
                  className="h-11 bg-white/5 border-white/10 focus:border-brand-yellow/50 transition-all text-sm rounded-lg text-white placeholder:text-white/20"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-1">Mot de passe</Label>
                <Input 
                  id="password" 
                  type="password"
                  className="h-11 bg-white/5 border-white/10 focus:border-brand-yellow/50 transition-all text-sm rounded-lg text-white"
                />
              </div>

              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full h-11 bg-brand-yellow text-brand-blue-deep hover:bg-brand-yellow-dark font-bold rounded-lg shadow-sm text-sm uppercase tracking-wider mt-2 transition-all active:scale-[0.98]"
              >
                {isLoading ? "Authentification..." : "Se connecter"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="p-0">
            <Link 
              href="/" 
              className="w-full py-4 text-center text-[10px] font-bold text-white/20 uppercase tracking-widest hover:bg-white/5 transition-all border-t border-white/5"
            >
              Retour au site
            </Link>
          </CardFooter>
        </Card>

        <p className="mt-8 text-center text-brand-blue-muted/30 text-[9px] uppercase tracking-[0.3em]">
          © 2024 Héméré Capital
        </p>
      </motion.div>
    </div>
  )
}
