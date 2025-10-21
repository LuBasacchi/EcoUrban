"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { getEcopontos, type Ecoponto } from "@/lib/mock-data"
import { Plus, Search, Edit, MapPin } from "lucide-react"
import Link from "next/link"

export default function EcopontosPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [ecopontos, setEcopontos] = useState<Ecoponto[]>([])

  useEffect(() => {
    setEcopontos(getEcopontos())
  }, [])

  const filteredEcopontos = ecopontos.filter(
    (eco) =>
      eco.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      eco.city.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-[#2E7D32] mb-2">Gerenciar Ecopontos</h1>
          <p className="text-muted-foreground">Adicione, edite ou visualize todos os ecopontos cadastrados</p>
        </div>
        <Link href="/ecopontos/novo">
          <Button className="bg-[#2E7D32] hover:bg-[#1B5E20]">
            <Plus className="w-4 h-4 mr-2" />
            Novo Ecoponto
          </Button>
        </Link>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input
            placeholder="Buscar ecopontos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Ecopontos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEcopontos.map((eco) => (
          <Card key={eco.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <CardTitle className="text-lg">{eco.name}</CardTitle>
                <Badge
                  variant={eco.status === "active" ? "default" : "secondary"}
                  className={eco.status === "active" ? "bg-[#4CAF50]" : ""}
                >
                  {eco.status === "active" ? "Ativo" : eco.status === "maintenance" ? "Manutenção" : "Inativo"}
                </Badge>
              </div>
              <CardDescription className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>
                  {eco.address}, {eco.city}
                </span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Materiais aceitos:</p>
                <div className="flex flex-wrap gap-1">
                  {eco.materials.slice(0, 3).map((material) => (
                    <Badge key={material} variant="outline" className="text-xs">
                      {material}
                    </Badge>
                  ))}
                  {eco.materials.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{eco.materials.length - 3}
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <Link href={`/ecopontos/${eco.id}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Ver Detalhes
                  </Button>
                </Link>
                <Link href={`/ecopontos/editar/${eco.id}`}>
                  <Button size="sm" className="bg-[#2E7D32] hover:bg-[#1B5E20]">
                    <Edit className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
