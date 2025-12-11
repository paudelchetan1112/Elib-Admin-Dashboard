"use client"

import * as React from "react"

import {

  BookOpen,
  Bot,
ShoppingCart,
  Frame,
Home,
  Map,
  PieChart,
  BarChart3,
  User,
  Book,

} from "lucide-react"

import { NavMain } from "../components/nav-main"
import { NavUser } from "../components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "../components/ui/sidebar"

// Sample data
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },

  navMain: [
    {
      title: "Home",
      url: "#",
      icon:Home,
    
      isActive: true,
    },
  
    {
      title: "Books",
      url: "#",
         icon: Book,
    },
   
   
  ],

 
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
   <SidebarHeader>
  {/* Full logo (icon + text) */}
  <div className="flex items-center gap-2">
    <img
      src="elib.svg"
      alt="E-LIB icon"
      className="h-8 w-8"
    />
  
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