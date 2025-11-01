"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { FileText, Users, LayoutDashboard, Menu, LogOut, FileStack } from "lucide-react"
import { cn } from "@/lib/utils"
import { CreateMenu } from "@/components/create-menu"

const navigation = [
  { name: "Panel", href: "/dashboard", icon: LayoutDashboard },
  { name: "Facturas", href: "/dashboard/invoices", icon: FileText },
  { name: "Clientes", href: "/dashboard/clients", icon: Users },
  { name: "Modelos PDF", href: "/dashboard/pdf-templates", icon: FileStack },
]

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar para desktop */}
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 flex-col border-r bg-gradient-to-b from-[#0055A4] via-[#0055A4] to-[#EF4135] lg:flex">
        <div className="flex h-16 items-center gap-2 border-b border-white/20 px-6">
          <FileText className="h-6 w-6 text-white" />
          <span className="text-lg font-bold text-white">Chaleur & Rénovations</span>
        </div>
        <div className="p-4">
          <CreateMenu />
        </div>
        <nav className="flex-1 space-y-1 px-4">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-white/20 text-white backdrop-blur-sm"
                    : "text-white/90 hover:bg-white/10 hover:text-white",
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            )
          })}
        </nav>
        <div className="border-t border-white/20 p-4">
          <Button
            variant="outline"
            className="w-full justify-start border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            onClick={handleLogout}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Cerrar Sesión
          </Button>
        </div>
      </aside>

      {/* Header para mobile */}
      <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background px-4 lg:hidden">
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 bg-gradient-to-b from-[#0055A4] via-[#0055A4] to-[#EF4135] p-0">
            <div className="flex h-16 items-center gap-2 border-b border-white/20 px-6">
              <FileText className="h-6 w-6 text-white" />
              <span className="text-lg font-bold text-white">Chaleur & Rénovations</span>
            </div>
            <div className="p-4">
              <CreateMenu />
            </div>
            <nav className="flex-1 space-y-1 px-4">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-white/20 text-white backdrop-blur-sm"
                        : "text-white/90 hover:bg-white/10 hover:text-white",
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.name}
                  </Link>
                )
              })}
            </nav>
            <div className="border-t border-white/20 p-4">
              <Button
                variant="outline"
                className="w-full justify-start border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                onClick={handleLogout}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Cerrar Sesión
              </Button>
            </div>
          </SheetContent>
        </Sheet>
        <div className="flex items-center gap-2">
          <FileText className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold">Chaleur & Rénovations</span>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="lg:pl-64">
        <div className="p-6 lg:p-8">{children}</div>
      </main>
    </div>
  )
}
