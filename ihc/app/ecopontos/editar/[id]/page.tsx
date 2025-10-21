"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { allMaterials, getEcopontos, updateEcoponto, deleteEcoponto } from "@/lib/mock-data"
import { ArrowLeft, Trash2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export default function EditarEcopontoPage({ params }: { params: { id: string } }) {
  const { id } = params
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    hours: "",
    capacity: "média",
    status: "active" as "active" | "inactive" | "maintenance",
  })
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([])
  const [ecopontoFound, setEcopontoFound] = useState(true)

  useEffect(() => {
    const ecopontos = getEcopontos()
    const ecoponto = ecopontos.find((e) => e.id === id)

    if (!ecoponto) {
      setEcopontoFound(false)
      return
    }

    setFormData({
      name: ecoponto.name,
      phone: ecoponto.phone,
      email: ecoponto.email,
      address: ecoponto.address,
      city: ecoponto.city,
      state: ecoponto.state,
      zipCode: ecoponto.zipCode,
      hours: ecoponto.hours,
      capacity: ecoponto.capacity.toLowerCase(),
      status: ecoponto.status,
    })
    setSelectedMaterials(ecoponto.materials)
  }, [id])

  if (!ecopontoFound) {
    return (
      <div className="p-8">
        <p className="text-muted-foreground">Ecoponto não encontrado.</p>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    const success = updateEcoponto(id, {
      ...formData,
      materials: selectedMaterials,
      capacity: formData.capacity.charAt(0).toUpperCase() + formData.capacity.slice(1),
    })

    setTimeout(() => {
      if (success) {
        toast({
          title: "Ecoponto atualizado com sucesso!",
          description: "As alterações foram salvas.",
        })
        router.push(`/ecopontos/${id}`)
      } else {
        toast({
          title: "Erro ao atualizar",
          description: "Não foi possível salvar as alterações.",
          variant: "destructive",
        })
      }
      setLoading(false)
    }, 500)
  }

  const handleDelete = () => {
    const success = deleteEcoponto(id)

    if (success) {
      toast({
        title: "Ecoponto excluído",
        description: "O ecoponto foi removido do sistema.",
        variant: "destructive",
      })
      router.push("/ecopontos")
    } else {
      toast({
        title: "Erro ao excluir",
        description: "Não foi possível excluir o ecoponto.",
        variant: "destructive",
      })
    }
  }

  const toggleMaterial = (material: string) => {
    setSelectedMaterials((prev) => (prev.includes(material) ? prev.filter((m) => m !== material) : [...prev, material]))
  }

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="p-8">
      <Button variant="ghost" onClick={() => router.back()} className="mb-4 text-[#2E7D32]">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Voltar
      </Button>

      <Card className="max-w-3xl">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl text-[#2E7D32]">Editar Ecoponto</CardTitle>
              <CardDescription>Atualize as informações do ecoponto</CardDescription>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Excluir
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="bg-white">
                <AlertDialogHeader>
                  <AlertDialogTitle>Tem certeza que deseja excluir?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Esta ação não pode ser desfeita. O ecoponto será permanentemente removido do sistema e todos os seus
                    dados serão perdidos.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700 text-white">
                    Sim, excluir
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Nome do Ecoponto *</Label>
                <Input id="name" value={formData.name} onChange={(e) => updateField("name", e.target.value)} required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Telefone *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">E-mail *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-[#2E7D32]">Endereço</h3>
              <div>
                <Label htmlFor="address">Rua e Número *</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  required
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="city">Cidade *</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => updateField("city", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="state">Estado *</Label>
                  <Input
                    id="state"
                    value={formData.state}
                    onChange={(e) => updateField("state", e.target.value)}
                    maxLength={2}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="zipCode">CEP *</Label>
                  <Input
                    id="zipCode"
                    value={formData.zipCode}
                    onChange={(e) => updateField("zipCode", e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-[#2E7D32]">Materiais Aceitos *</h3>
              <div className="grid grid-cols-2 gap-3">
                {allMaterials.map((material) => (
                  <div key={material} className="flex items-center space-x-2">
                    <Checkbox
                      id={`edit-${material}`}
                      checked={selectedMaterials.includes(material)}
                      onCheckedChange={() => toggleMaterial(material)}
                    />
                    <Label htmlFor={`edit-${material}`} className="cursor-pointer">
                      {material}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-[#2E7D32]">Informações Adicionais</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="hours">Horário de Funcionamento *</Label>
                  <Input
                    id="hours"
                    value={formData.hours}
                    onChange={(e) => updateField("hours", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="capacity">Capacidade</Label>
                  <Select value={formData.capacity} onValueChange={(value) => updateField("capacity", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pequena">Pequena</SelectItem>
                      <SelectItem value="média">Média</SelectItem>
                      <SelectItem value="grande">Grande</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => updateField("status", value as "active" | "inactive" | "maintenance")}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    <SelectItem value="active">Ativo</SelectItem>
                    <SelectItem value="inactive">Inativo</SelectItem>
                    <SelectItem value="maintenance">Em Manutenção</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button type="submit" className="bg-[#2E7D32] hover:bg-[#1B5E20]" disabled={loading}>
                {loading ? "Salvando..." : "Salvar Alterações"}
              </Button>
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancelar
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
