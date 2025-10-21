"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getEcopontos, type Ecoponto } from "@/lib/mock-data"
import { MapPin, Clock, Phone, Mail, Package, ArrowLeft, FileText, Edit } from "lucide-react"
import Link from "next/link"

export default function EcopontoDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [ecoponto, setEcoponto] = useState<Ecoponto | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const ecopontos = getEcopontos()
    const found = ecopontos.find((e) => e.id === params.id)
    setEcoponto(found || null)
    setLoading(false)
  }, [params.id])

  if (loading) {
    return (
      <div className="p-8">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    )
  }

  if (!ecoponto) {
    return (
      <div className="p-8">
        <p className="text-muted-foreground">Ecoponto não encontrado.</p>
        <Button onClick={() => router.back()} className="mt-4">
          Voltar
        </Button>
      </div>
    )
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" onClick={() => router.back()} className="mb-4 text-[#2E7D32]">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#2E7D32] mb-2">{ecoponto.name}</h1>
            <p className="text-muted-foreground flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {ecoponto.address}, {ecoponto.city} - {ecoponto.state}
            </p>
          </div>
          <Badge
            variant={ecoponto.status === "active" ? "default" : "secondary"}
            className={`${ecoponto.status === "active" ? "bg-[#4CAF50]" : ""} text-sm px-4 py-2`}
          >
            {ecoponto.status === "active" ? "Ativo" : ecoponto.status === "maintenance" ? "Em Manutenção" : "Inativo"}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle>Informações de Contato</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5 text-[#2E7D32]" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Telefone</p>
                  <p className="font-medium">{ecoponto.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#2E7D32]" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">E-mail</p>
                  <p className="font-medium">{ecoponto.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#2E7D32]" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Endereço Completo</p>
                  <p className="font-medium">
                    {ecoponto.address}, {ecoponto.city} - {ecoponto.state}
                  </p>
                  <p className="text-sm text-muted-foreground">CEP: {ecoponto.zipCode}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Operating Hours */}
          <Card>
            <CardHeader>
              <CardTitle>Horário de Funcionamento</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#2E7D32]" />
                </div>
                <p className="font-medium">{ecoponto.hours}</p>
              </div>
            </CardContent>
          </Card>

          {/* Materials Accepted */}
          <Card>
            <CardHeader>
              <CardTitle>Materiais Aceitos</CardTitle>
              <CardDescription>Este ecoponto aceita os seguintes tipos de materiais</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {ecoponto.materials.map((material) => (
                  <Badge key={material} variant="outline" className="text-sm px-3 py-1 border-[#2E7D32] text-[#2E7D32]">
                    {material}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-4">
          <Card className="bg-[#2E7D32] text-white">
            <CardHeader>
              <CardTitle className="text-white">Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href={`/relatorios?ecoponto=${ecoponto.id}`} className="block">
                <Button className="w-full bg-white text-[#2E7D32] hover:bg-gray-100">
                  <FileText className="w-4 h-4 mr-2" />
                  Gerar Relatório
                </Button>
              </Link>
              <Link href={`/ecopontos/editar/${ecoponto.id}`} className="block">
                <Button variant="outline" className="w-full border-white text-white hover:bg-white/10 bg-transparent">
                  <Edit className="w-4 h-4 mr-2" />
                  Editar Ecoponto
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Informações Adicionais</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="text-muted-foreground">Capacidade</p>
                <p className="font-medium flex items-center gap-2">
                  <Package className="w-4 h-4 text-[#2E7D32]" />
                  {ecoponto.capacity}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Coordenadas</p>
                <p className="font-medium text-xs">
                  {ecoponto.lat}, {ecoponto.lng}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
