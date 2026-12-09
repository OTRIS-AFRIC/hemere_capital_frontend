"use client"

import React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { LayoutDashboard, FileText, Image, LogOut, User as UserIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { authService } from "@/services/authService"
import { AuthGuard } from "@/components/admin/AuthGuard"
import { User } from "@/types/auth"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [admin, setAdmin] = React.useState<User | null>(null)

  // Récupérer le profil de l'admin connecté
  React.useEffect(() => {
    if (pathname !== "/admin/login") {
      authService.getMe()
        .then((res) => setAdmin(res.user))
        .catch(() => {
          localStorage.removeItem("admin_token")
          router.push("/admin/login")
        })
    }
  }, [pathname, router])

  const handleLogout = async () => {
    try {
      await authService.logout()
    } finally {
      router.push("/admin/login")
    }
  }

  if (pathname === "/admin/login") {
    return <AuthGuard>{children}</AuthGuard>
  }

  const menuItems = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Gestion Blog", href: "/admin/blog", icon: FileText },
    // { name : "Médias", href: "/admin/media", icon : Image},
  ]

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 flex">
        
        {/* ================= SIDEBAR ================= */}
        <aside className="w-64 bg-brand-blue-deep text-white flex flex-col justify-between p-4 border-r border-white/5">
          <div className="space-y-8">
            {/* Titre / Branding */}
            <div className="px-3 py-2">
              <h2 className="text-lg font-bold tracking-wider uppercase text-brand-yellow">Héméré Capital</h2>
              <p className="text-[10px] text-white/40 uppercase tracking-widest mt-0.5">Console d'administration</p>
            </div>

            {/* Menu de navigation */}
            <nav className="space-y-1">
              {menuItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href))
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all uppercase tracking-wider text-xs",
                      isActive 
                        ? "bg-brand-yellow text-brand-blue-deep font-bold shadow-md" 
                        : "text-white/70 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <item.icon size={18} />
                    {item.name}
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* Profil & Déconnexion en bas de Sidebar */}
          <div className="border-t border-white/10 pt-4 space-y-3">
            <div className="flex items-center gap-2.5 px-3">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-brand-yellow">
                <UserIcon size={16} />
              </div>
              <div className="truncate">
                <p className="text-xs font-bold truncate">{admin?.name || "Administrateur"}</p>
                <p className="text-[10px] text-white/40 truncate">{admin?.email}</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all uppercase tracking-wider"
            >
              <LogOut size={16} />
              Déconnexion
            </button>
          </div>
        </aside>

        {/* ================= EN-TÊTE & CONTENU PRINCIPAL ================= */}
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 flex items-center justify-between px-8 z-10">
            <h1 className="text-sm font-bold uppercase tracking-widest text-zinc-800 dark:text-zinc-200">
              {menuItems.find(item => item.href === pathname)?.name || "Vue d'ensemble"}
            </h1>
          </header>

          <main className="flex-1 p-8 overflow-y-auto">
            {children}
          </main>
        </div>

      </div>
    </AuthGuard>
  )
}