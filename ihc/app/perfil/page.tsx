"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Mail, Briefcase, Calendar, Edit2, Save, X } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function PerfilPage() {
  const { toast } = useToast()
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [originalUserData, setOriginalUserData] = useState({
    name: "",
    email: "",
    role: "Administrador",
    joinDate: "Janeiro 2024",
    phone: "",
    department: "Gestão Ambiental",
  })
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    role: "Administrador",
    joinDate: "Janeiro 2024",
    phone: "",
    department: "Gestão Ambiental",
  })

  useEffect(() => {
    const name = localStorage.getItem("user_name") || "Usuário"
    const email = localStorage.getItem("user_email") || "usuario@ecopontos.com"
    const phone = localStorage.getItem("user_phone") || ""
    const department = localStorage.getItem("user_department") || "Gestão Ambiental"
    const role = localStorage.getItem("user_role") || "Administrador"
    const joinDate = localStorage.getItem("user_joinDate") || "Janeiro 2024"

    const loadedData = { name, email, phone, department, role, joinDate }
    setUserData(loadedData)
    setOriginalUserData(loadedData)
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    setTimeout(() => {
      localStorage.setItem("user_name", userData.name)
      localStorage.setItem("user_phone", userData.phone)
      localStorage.setItem("user_department", userData.department)
      localStorage.setItem("user_role", userData.role)

      setOriginalUserData(userData)

      toast({
        title: "Perfil atualizado com sucesso!",
        description: "Suas informações foram salvas.",
      })
      setIsEditing(false)
      setLoading(false)
    }, 1000)
  }

  const handleChange = (field: string, value: string) => {
    setUserData((prev) => ({ ...prev, [field]: value }))
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#2E7D32] mb-2">Meu Perfil</h1>
        <p className="text-muted-foreground">Gerencie suas informações pessoais</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Avatar className="w-24 h-24 bg-[#2E7D32] text-white text-2xl">
                <AvatarFallback className="bg-[#2E7D32] text-white text-2xl">
                  {getInitials(userData.name)}
                </AvatarFallback>
              </Avatar>
            </div>
            <CardTitle className="text-xl">{userData.name}</CardTitle>
            <CardDescription>{userData.role}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground break-all">{userData.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Briefcase className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">{userData.department}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Membro desde {userData.joinDate}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Informações Pessoais</CardTitle>
                <CardDescription>Atualize seus dados cadastrais</CardDescription>
              </div>
              {!isEditing && (
                <Button
                  onClick={() => {
                    setIsEditing(true)
                    setOriginalUserData(userData)
                  }}
                  className="bg-[#2E7D32] hover:bg-[#1B5E20]"
                >
                  <Edit2 className="w-4 h-4 mr-2" />
                  Editar
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Nome completo</Label>
                  <Input
                    id="name"
                    value={userData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    disabled={!isEditing}
                    className={!isEditing ? "bg-muted" : ""}
                  />
                </div>

                <div>
                  <Label htmlFor="email">E-mail</Label>
                  <Input
                    id="email"
                    type="email"
                    value={userData.email}
                    disabled
                    className="bg-muted cursor-not-allowed"
                  />
                  <p className="text-xs text-muted-foreground mt-1">O e-mail não pode ser alterado</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Telefone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(11) 1234-5678"
                      value={userData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      disabled={!isEditing}
                      className={!isEditing ? "bg-muted" : ""}
                    />
                  </div>
                  <div>
                    <Label htmlFor="department">Departamento</Label>
                    <Input
                      id="department"
                      value={userData.department}
                      onChange={(e) => handleChange("department", e.target.value)}
                      disabled={!isEditing}
                      className={!isEditing ? "bg-muted" : ""}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="role">Cargo</Label>
                  <Input
                    id="role"
                    value={userData.role}
                    onChange={(e) => handleChange("role", e.target.value)}
                    disabled={!isEditing}
                    className={!isEditing ? "bg-muted" : ""}
                  />
                </div>
              </div>

              {isEditing && (
                <div className="flex gap-3 pt-4">
                  <Button type="submit" className="bg-[#2E7D32] hover:bg-[#1B5E20]" disabled={loading}>
                    <Save className="w-4 h-4 mr-2" />
                    {loading ? "Salvando..." : "Salvar Alterações"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setUserData(originalUserData)
                      setIsEditing(false)
                    }}
                  >
                    <X className="w-4 h-4 mr-2" />
                    Cancelar
                  </Button>
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
