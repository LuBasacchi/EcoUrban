"use client"

import Link from "next/link"
import { Leaf, LogIn, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"

export function LandingSidebar() {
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

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 space-y-6">
        <div className="text-center space-y-3">
          <h2 className="text-2xl font-bold">Bem-vindo!</h2>
          <p className="text-white/80 text-sm leading-relaxed">
            Gerencie pontos de coleta de materiais recicláveis de forma eficiente e sustentável
          </p>
        </div>

        <div className="w-full space-y-3">
          <Link href="/login" className="block">
            <Button className="w-full bg-white text-[#2E7D32] hover:bg-white/90 font-medium">
              <LogIn className="mr-2 h-4 w-4" />
              Entrar
            </Button>
          </Link>
          <Link href="/cadastro" className="block">
            <Button
              variant="outline"
              className="w-full border-white text-white hover:bg-white/10 font-medium bg-transparent"
            >
              <UserPlus className="mr-2 h-4 w-4" />
              Criar Conta
            </Button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-[#1B5E20] p-4 text-center">
        <p className="text-xs text-white/60">© 2025 EcoUrban. Todos os direitos reservados.</p>
      </div>
    </div>
  )
}
