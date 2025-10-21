"use client"

import { useState, useMemo, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapComponent } from "@/components/map-component"
import { getEcopontos, allMaterials, type Ecoponto } from "@/lib/mock-data"
import { Search, MapPin, Clock, Filter } from "lucide-react"
import Link from "next/link"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export default function LocalizacoesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([])
  const [selectedEcoponto, setSelectedEcoponto] = useState<string | undefined>()
  const [showFilters, setShowFilters] = useState(false)
  const [ecopontos, setEcopontos] = useState<Ecoponto[]>([])

  useEffect(() => {
    setEcopontos(getEcopontos())
  }, [])

  const filteredEcopontos = useMemo(() => {
    return ecopontos.filter((eco) => {
      const matchesSearch =
        eco.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        eco.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        eco.city.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesMaterials =
        selectedMaterials.length === 0 || selectedMaterials.some((mat) => eco.materials.includes(mat))

      return matchesSearch && matchesMaterials
    })
  }, [searchQuery, selectedMaterials, ecopontos])

  const toggleMaterial = (material: string) => {
    setSelectedMaterials((prev) => (prev.includes(material) ? prev.filter((m) => m !== material) : [...prev, material]))
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 bg-white border-b">
        <h1 className="text-3xl font-bold text-[#2E7D32] mb-4">Localizações</h1>
        <div className="flex gap-4 items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Buscar por nome, endereço ou cidade..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="border-[#2E7D32] text-[#2E7D32] hover:bg-[#E8F5E9]"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filtros
          </Button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="mt-4 p-4 bg-[#E8F5E9] rounded-lg">
            <p className="font-medium text-sm mb-3 text-[#2E7D32]">Filtrar por materiais aceitos:</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {allMaterials.map((material) => (
                <div key={material} className="flex items-center space-x-2">
                  <Checkbox
                    id={material}
                    checked={selectedMaterials.includes(material)}
                    onCheckedChange={() => toggleMaterial(material)}
                  />
                  <Label htmlFor={material} className="text-sm cursor-pointer">
                    {material}
                  </Label>
                </div>
              ))}
            </div>
            {selectedMaterials.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedMaterials([])}
                className="mt-3 text-[#2E7D32]"
              >
                Limpar filtros
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Map */}
        <div className="flex-1 p-6">
          <MapComponent
            ecopontos={filteredEcopontos}
            selectedId={selectedEcoponto}
            onMarkerClick={setSelectedEcoponto}
          />
        </div>

        {/* List */}
        <div className="w-96 border-l bg-white overflow-y-auto p-6">
          <h2 className="text-lg font-semibold mb-4">
            {filteredEcopontos.length} {filteredEcopontos.length === 1 ? "Ecoponto" : "Ecopontos"}
          </h2>
          <div className="space-y-4">
            {filteredEcopontos.map((eco) => (
              <Card
                key={eco.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedEcoponto === eco.id ? "border-[#2E7D32] border-2" : ""
                }`}
                onClick={() => setSelectedEcoponto(eco.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-base">{eco.name}</CardTitle>
                    <Badge
                      variant={eco.status === "active" ? "default" : "secondary"}
                      className={eco.status === "active" ? "bg-[#4CAF50]" : ""}
                    >
                      {eco.status === "active" ? "Ativo" : eco.status === "maintenance" ? "Manutenção" : "Inativo"}
                    </Badge>
                  </div>
                  <CardDescription className="flex items-start gap-2 text-xs">
                    <MapPin className="w-3 h-3 mt-0.5 flex-shrink-0" />
                    <span>
                      {eco.address}, {eco.city}
                    </span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{eco.hours}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {eco.materials.map((material) => (
                      <Badge key={material} variant="outline" className="text-xs">
                        {material}
                      </Badge>
                    ))}
                  </div>
                  <Link href={`/ecopontos/${eco.id}`}>
                    <Button size="sm" className="w-full mt-2 bg-[#2E7D32] hover:bg-[#1B5E20]">
                      Ver Detalhes
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
