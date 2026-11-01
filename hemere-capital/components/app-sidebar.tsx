"use client"

import * as React from "react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar"
import { Settings2Icon, CalendarIcon } from "lucide-react"

// This is sample data.
const data = {
  user: {
    name: "Emmanuel SALÉ",
    email: "e.sale@hemere-capital.fr",
    avatar: "/hemeres.jpg",
  },
  navMain: [
    {
      title: "Rendez-vous",
      url: "/admin",
      icon: <CalendarIcon />,
      isActive: true,
    },
    {
      title: "Paramètres",
      url: "/admin/settings",
      icon: <Settings2Icon />,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { state } = useSidebar()
  const isCollapsed = state === "collapsed"

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <div className="flex items-center gap-3 px-4 py-4 overflow-hidden">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-yellow text-brand-blue-deep font-extrabold text-sm shadow-sm">
            H
          </div>
          {!isCollapsed && (
            <div className="flex flex-col gap-0.5 leading-none transition-all duration-300 opacity-100">
              <span className="text-sm font-bold text-brand-blue-deep dark:text-white uppercase tracking-tight truncate">Héméré Capital</span>
              <span className="text-[10px] text-brand-blue-muted font-medium uppercase tracking-widest truncate">Administrateur</span>
            </div>
          )}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
