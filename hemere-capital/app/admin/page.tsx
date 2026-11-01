"use client"

import React from "react"
import { FileText, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-tight">Bonjour !</h2>
        <p className="text-sm text-zinc-500">Bienvenue sur votre espace de gestion centralisé.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="shadow-sm border-gray-200 dark:border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-zinc-500">Contenu éditorial</CardTitle>
            <FileText className="h-4 w-4 text-brand-blue-deep" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Blog</div>
            <p className="text-xs text-zinc-500 mt-1">Gérer les articles, brouillons et visuels.</p>
            <Link 
              href="/admin/blog" 
              className="text-xs text-brand-blue-deep font-semibold flex items-center gap-1 mt-4 hover:underline"
            >
              Accéder aux articles <ArrowUpRight size={14} />
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}