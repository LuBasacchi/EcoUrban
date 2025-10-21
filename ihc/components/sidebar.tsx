"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Home, MapPin, FileText, Map, User, LogOut, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"

const navigation = [
  { name: "Home", href: "/home", icon: Home },
  { name: "Localizações", href: "/localizacoes", icon: MapPin },
  { name: "Relatórios", href: "/relatorios", icon: FileText },
  { name: "Ecopontos", href: "/ecopontos", icon: Map },
  { name: "Perfil", href: "/perfil", icon: User },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("auth_token")
    localStorage.removeItem("user_email")
    router.push("/")
  }

  return (
    <div className="flex h-screen w-64 flex-col bg-[#2E7D32] text-white">
      {/* Logo */}
      <div className="flex h-20 items-center justify-center border-b border-[#1B5E20]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <Leaf className="w-6 h-6 text-[#2E7D32]" />
          </div>
          <span className="text-xl font-bold">EcoUrban</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                isActive ? "bg-[#1B5E20] text-white" : "text-white/80 hover:bg-[#1B5E20]/50 hover:text-white"
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="border-t border-[#1B5E20] p-4">
        <Button
          onClick={handleLogout}
          variant="ghost"
          className="w-full justify-start text-white/80 hover:bg-[#1B5E20]/50 hover:text-white"
        >
          <LogOut className="mr-3 h-5 w-5" />
          Sair
        </Button>
      </div>
    </div>
  )
}
