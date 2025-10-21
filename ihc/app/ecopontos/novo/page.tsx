"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { allMaterials, addEcoponto, getEcopontos, type Ecoponto } from "@/lib/mock-data"
import { ArrowLeft } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function NovoEcopontoPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([])
  const [capacity, setCapacity] = useState<string>("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)

    // Generate unique ID
    const existingEcopontos = getEcopontos()
    const maxId = existingEcopontos.reduce((max, eco) => Math.max(max, Number.parseInt(eco.id) || 0), 0)
    const newId = (maxId + 1).toString()

    // Create new ecoponto object
    const newEcoponto: Ecoponto = {
      id: newId,
      name: formData.get("name") as string,
      address: formData.get("address") as string,
      city: formData.get("city") as string,
      state: formData.get("state") as string,
      zipCode: formData.get("zipCode") as string,
      phone: formData.get("phone") as string,
      email: formData.get("email") as string,
      hours: formData.get("hours") as string,
      materials: selectedMaterials,
      capacity: capacity || "Média",
      status: "active",
      // Default coordinates (São Paulo center) - in a real app, would geocode the address
      lat: -23.5505 + (Math.random() - 0.5) * 0.1,
      lng: -46.6333 + (Math.random() - 0.5) * 0.1,
    }

    // Save to localStorage
    const success = addEcoponto(newEcoponto)

    // Simulate API call delay
    setTimeout(() => {
      if (success) {
        toast({
          title: "Ecoponto criado com sucesso!",
          description: "O novo ecoponto foi adicionado ao sistema.",
        })
        router.push("/ecopontos")
      } else {
        toast({
          title: "Erro ao criar ecoponto",
          description: "Tente novamente mais tarde.",
          variant: "destructive",
        })
      }
      setLoading(false)
    }, 1000)
  }

  const toggleMaterial = (material: string) => {
    setSelectedMaterials((prev) => (prev.includes(material) ? prev.filter((m) => m !== material) : [...prev, material]))
  }

  return (
    <div className="p-8">
      <Button variant="ghost" onClick={() => router.back()} className="mb-4 text-[#2E7D32]">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Voltar
      </Button>

      <Card className="max-w-3xl">
        <CardHeader>
          <CardTitle className="text-2xl text-[#2E7D32]">Novo Ecoponto</CardTitle>
          <CardDescription>Preencha as informações para cadastrar um novo ecoponto</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Nome do Ecoponto *</Label>
                <Input id="name" name="name" placeholder="Ex: Ecoponto Centro" required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Telefone *</Label>
                  <Input id="phone" name="phone" type="tel" placeholder="(11) 1234-5678" required />
                </div>
                <div>
                  <Label htmlFor="email">E-mail *</Label>
                  <Input id="email" name="email" type="email" placeholder="contato@ecoponto.com" required />
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="space-y-4">
              <h3 className="font-semibold text-[#2E7D32]">Endereço</h3>
              <div>
                <Label htmlFor="address">Rua e Número *</Label>
                <Input id="address" name="address" placeholder="Rua das Flores, 123" required />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="city">Cidade *</Label>
                  <Input id="city" name="city" placeholder="São Paulo" required />
                </div>
                <div>
                  <Label htmlFor="state">Estado *</Label>
                  <Input id="state" name="state" placeholder="SP" maxLength={2} required />
                </div>
                <div>
                  <Label htmlFor="zipCode">CEP *</Label>
                  <Input id="zipCode" name="zipCode" placeholder="01234-567" required />
                </div>
              </div>
            </div>

            {/* Materials */}
            <div className="space-y-4">
              <h3 className="font-semibold text-[#2E7D32]">Materiais Aceitos *</h3>
              <div className="grid grid-cols-2 gap-3">
                {allMaterials.map((material) => (
                  <div key={material} className="flex items-center space-x-2">
                    <Checkbox
                      id={`new-${material}`}
                      checked={selectedMaterials.includes(material)}
                      onCheckedChange={() => toggleMaterial(material)}
                    />
                    <Label htmlFor={`new-${material}`} className="cursor-pointer">
                      {material}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Info */}
            <div className="space-y-4">
              <h3 className="font-semibold text-[#2E7D32]">Informações Adicionais</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="hours">Horário de Funcionamento *</Label>
                  <Input id="hours" name="hours" placeholder="Segunda a Sexta: 8h às 18h" required />
                </div>
                <div>
                  <Label htmlFor="capacity">Capacidade</Label>
                  <Select value={capacity} onValueChange={setCapacity}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      <SelectItem value="Pequena">Pequena</SelectItem>
                      <SelectItem value="Média">Média</SelectItem>
                      <SelectItem value="Grande">Grande</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button type="submit" className="bg-[#2E7D32] hover:bg-[#1B5E20]" disabled={loading}>
                {loading ? "Salvando..." : "Criar Ecoponto"}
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
