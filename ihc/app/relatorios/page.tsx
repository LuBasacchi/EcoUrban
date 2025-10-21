"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getEcopontos } from "@/lib/mock-data"
import { Download, FileText, TrendingUp, Recycle, Package, Calendar } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Line, LineChart, Legend } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const generateMonthlyData = (ecopontoId: string, period: string) => {
  const seed = ecopontoId === "all" ? 0 : Number.parseInt(ecopontoId) || 1

  // For "all", use higher multipliers to represent sum of all ecopontos
  const isAll = ecopontoId === "all"
  const baseMultipliers = isAll
    ? {
        papel: 3.5,
        plastico: 3.2,
        metal: 3.8,
        vidro: 3.3,
      }
    : {
        papel: 1 + seed * 0.3,
        plastico: 1 + seed * 0.25,
        metal: 1 + seed * 0.4,
        vidro: 1 + seed * 0.35,
      }

  // Add variation to each month based on ecoponto ID
  const monthVariation = (month: number) => {
    return 1 + Math.sin(seed + month) * 0.2
  }

  const monthNames = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"]

  // Get current date
  const now = new Date()
  const currentMonth = now.getMonth() // 0-11 (October = 9)

  // Determine how many months to show
  let monthsToShow = 6
  if (period === "1month") monthsToShow = 1
  else if (period === "3months") monthsToShow = 3
  else if (period === "6months") monthsToShow = 6
  else if (period === "1year") monthsToShow = 12

  // Generate months going backwards from current month
  const months = []
  for (let i = 0; i < monthsToShow; i++) {
    const monthIndex = (currentMonth - i + 12) % 12
    months.unshift({
      // Add to beginning so oldest is first
      month: monthNames[monthIndex],
      index: monthIndex + 1,
    })
  }

  return months.map((m) => ({
    month: m.month,
    papel: Math.round((450 + m.index * 45) * baseMultipliers.papel * monthVariation(m.index)),
    plastico: Math.round((380 + m.index * 35) * baseMultipliers.plastico * monthVariation(m.index)),
    metal: Math.round((290 + m.index * 30) * baseMultipliers.metal * monthVariation(m.index)),
    vidro: Math.round((210 + m.index * 25) * baseMultipliers.vidro * monthVariation(m.index)),
  }))
}

const chartConfig = {
  papel: {
    label: "Papel",
    color: "#2E7D32",
  },
  plastico: {
    label: "Plástico",
    color: "#4CAF50",
  },
  metal: {
    label: "Metal",
    color: "#66BB6A",
  },
  vidro: {
    label: "Vidro",
    color: "#81C784",
  },
}

export default function RelatoriosPage() {
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const [selectedEcoponto, setSelectedEcoponto] = useState<string>("all")
  const [period, setPeriod] = useState<string>("6months")
  const [ecopontos, setEcopontos] = useState<any[]>([])
  const [monthlyData, setMonthlyData] = useState(generateMonthlyData("all", "6months"))

  useEffect(() => {
    setEcopontos(getEcopontos())
  }, [])

  useEffect(() => {
    const ecopontoId = searchParams.get("ecoponto")
    if (ecopontoId) {
      setSelectedEcoponto(ecopontoId)
    }
  }, [searchParams])

  useEffect(() => {
    setMonthlyData(generateMonthlyData(selectedEcoponto, period))
  }, [selectedEcoponto, period])

  const handleGenerateReport = () => {
    toast({
      title: "Relatório gerado com sucesso!",
      description: "O arquivo PDF está sendo preparado para download.",
    })
  }

  const handleExportData = () => {
    toast({
      title: "Dados exportados!",
      description: "O arquivo CSV foi baixado com sucesso.",
    })
  }

  const selectedEcopontoData = ecopontos.find((e) => e.id === selectedEcoponto)

  const totalColetado = monthlyData[monthlyData.length - 1]
  const totalSum = totalColetado.papel + totalColetado.plastico + totalColetado.metal + totalColetado.vidro

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#2E7D32] mb-2">Relatórios</h1>
        <p className="text-muted-foreground">Visualize estatísticas e gere relatórios sobre os ecopontos</p>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg">Filtros</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Ecoponto</label>
              <Select value={selectedEcoponto} onValueChange={setSelectedEcoponto}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  <SelectItem value="all">Todos os Ecopontos</SelectItem>
                  {ecopontos.map((eco) => (
                    <SelectItem key={eco.id} value={eco.id}>
                      {eco.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Período</label>
              <Select value={period} onValueChange={setPeriod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  <SelectItem value="1month">Último mês</SelectItem>
                  <SelectItem value="3months">Últimos 3 meses</SelectItem>
                  <SelectItem value="6months">Últimos 6 meses</SelectItem>
                  <SelectItem value="1year">Último ano</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end gap-2">
              <Button onClick={handleGenerateReport} className="bg-[#2E7D32] hover:bg-[#1B5E20] flex-1">
                <FileText className="w-4 h-4 mr-2" />
                Gerar PDF
              </Button>
              <Button onClick={handleExportData} variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Exportar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Coletado</CardDescription>
            <CardTitle className="text-3xl text-[#2E7D32]">{totalSum.toLocaleString()} kg</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center text-sm text-muted-foreground">
              <TrendingUp className="w-4 h-4 mr-1 text-[#4CAF50]" />
              <span className="text-[#4CAF50]">+12%</span>
              <span className="ml-1">vs mês anterior</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Papel</CardDescription>
            <CardTitle className="text-3xl">{totalColetado.papel} kg</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-[#2E7D32] h-2 rounded-full"
                  style={{ width: `${Math.round((totalColetado.papel / totalSum) * 100)}%` }}
                />
              </div>
              <span className="text-sm text-muted-foreground">
                {Math.round((totalColetado.papel / totalSum) * 100)}%
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Plástico</CardDescription>
            <CardTitle className="text-3xl">{totalColetado.plastico} kg</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-[#4CAF50] h-2 rounded-full"
                  style={{ width: `${Math.round((totalColetado.plastico / totalSum) * 100)}%` }}
                />
              </div>
              <span className="text-sm text-muted-foreground">
                {Math.round((totalColetado.plastico / totalSum) * 100)}%
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Ecopontos Ativos</CardDescription>
            <CardTitle className="text-3xl">{ecopontos.filter((e) => e.status === "active").length}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">de {ecopontos.length} total</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Coleta por Material</CardTitle>
            <CardDescription>Volume coletado (kg)</CardDescription>
          </CardHeader>
          <CardContent className="w-full">
            <ChartContainer config={chartConfig} className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Bar dataKey="papel" fill="var(--color-papel)" />
                  <Bar dataKey="plastico" fill="var(--color-plastico)" />
                  <Bar dataKey="metal" fill="var(--color-metal)" />
                  <Bar dataKey="vidro" fill="var(--color-vidro)" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="w-full">
          <CardHeader>
            <CardTitle>Tendência de Coleta</CardTitle>
            <CardDescription>Evolução do volume total coletado</CardDescription>
          </CardHeader>
          <CardContent className="w-full">
            <ChartContainer config={chartConfig} className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Line type="monotone" dataKey="papel" stroke="var(--color-papel)" strokeWidth={2} />
                  <Line type="monotone" dataKey="plastico" stroke="var(--color-plastico)" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Ecoponto Details */}
      {selectedEcopontoData && (
        <Card className="bg-[#E8F5E9]">
          <CardHeader>
            <CardTitle className="text-[#2E7D32]">Detalhes: {selectedEcopontoData.name}</CardTitle>
            <CardDescription>Informações específicas do ecoponto selecionado</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#2E7D32] rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Capacidade</p>
                  <p className="font-semibold text-lg">{selectedEcopontoData.capacity}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#2E7D32] rounded-lg flex items-center justify-center">
                  <Recycle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Materiais</p>
                  <p className="font-semibold text-lg">{selectedEcopontoData.materials.length} tipos</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#2E7D32] rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <p className="font-semibold text-lg capitalize">
                    {selectedEcopontoData.status === "active" ? "Ativo" : "Inativo"}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
