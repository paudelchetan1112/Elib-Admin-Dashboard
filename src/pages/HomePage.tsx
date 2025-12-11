import { AppSidebar } from "@/components/app-sidebar"
import React from "react"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"


import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Sun, Moon } from "lucide-react"
import { Link } from "react-router-dom"


export default function Page() {


   const [darkMode, setDarkMode] = React.useState(false)

  const toggleTheme = () => {
    setDarkMode(!darkMode)
    // You can hook into your theme provider here
    document.documentElement.classList.toggle("dark", !darkMode)
  }


  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
       <header className="flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
      {/* Sidebar trigger */}
      <SidebarTrigger className="-ml-1" />

      <Separator orientation="vertical" className="mx-2 h-6" />

      {/* Search bar */}
      <div className="flex-1">
        <Input
          type="search"
          placeholder="Search..."
          className="w-full max-w-sm"
        />
      </div>

      {/* Theme toggle */}
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        aria-label="Toggle theme"
      >
        {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </Button>

      {/* User actions */}
      <div className="flex items-center gap-2">
        <Button variant="outline"><Link to='/dashboard/auth/login'>Login</Link></Button>
        <Button variant="default"><Link to='/dashboard/auth/register'>Register</Link></Button>
      </div>
    </header>
 



        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <h1>Inventory</h1>
          <div className="grid auto-rows-min gap-4 md:grid-cols-3">
            <h1>Welcome to the admin dashboard</h1>
            {/* <div className="bg-muted/50 aspect-video rounded-xl" />
            <div className="bg-muted/50 aspect-video rounded-xl" />
            <div className="bg-muted/50 aspect-video rounded-xl" />
          </div>
          <div className="bg-muted/50 min-h-[100vh] flex-1 rounded-xl md:min-h-min" /> */}
        </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
