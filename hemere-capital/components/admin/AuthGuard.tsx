"use client"

import React from "react"
import { useRouter, usePathname } from "next/navigation"

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [isAuthorized, setIsAuthorized] = React.useState(false)

  React.useEffect(() => {
    const checkAuth = () => {
      // Don't protect the login page itself to avoid infinite redirect loops
      if (pathname === "/admin/login") {
        setIsAuthorized(true)
        return
      }

      const isAuthenticated = localStorage.getItem("hemere_admin_auth") === "true"

      if (!isAuthenticated) {
        router.push("/admin/login")
      } else {
        setIsAuthorized(true)
      }
    }

    checkAuth()
  }, [pathname, router])

  if (!isAuthorized && pathname !== "/admin/login") {
    return (
      <div className="min-h-screen bg-brand-blue-deep flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-brand-yellow/30 border-t-brand-yellow rounded-full animate-spin" />
      </div>
    )
  }

  return <>{children}</>
}
