"use client"

import { cn } from "@/lib/utils"

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: React.ReactNode
    isActive?: boolean
    items?: {
      title: string
      url: string
    }[]
  }[]
}) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Héméré Capital</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton asChild tooltip={item.title} isActive={item.isActive} className="h-12 px-4 transition-all duration-300 hover:bg-brand-yellow/10">
              <a href={item.url} className="flex items-center gap-3">
                <div className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
                  item.isActive ? "bg-brand-yellow text-brand-blue-deep" : "bg-muted text-muted-foreground group-hover:bg-brand-yellow/20 group-hover:text-brand-blue-deep"
                )}>
                  {item.icon}
                </div>
                <span className={cn(
                  "text-base font-semibold tracking-tight",
                  item.isActive ? "text-brand-blue-deep dark:text-white" : "text-muted-foreground"
                )}>{item.title}</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}
