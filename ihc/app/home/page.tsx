import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, MapPin, BarChart3, Recycle, Users, TrendingUp } from "lucide-react"

export default function HomePage() {
  return (
    <div className="p-8">
      {/* Hero Section */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-[#2E7D32] mb-4 text-balance">Bem-vindo ao Sistema EcoUrban</h1>
        <p className="text-lg text-muted-foreground max-w-3xl text-pretty">
          Gerencie pontos de coleta de materiais recicláveis de forma eficiente e sustentável. Nossa plataforma conecta
          comunidades, facilita a reciclagem e promove um futuro mais verde.
        </p>
      </div>

      {/* How it Works */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">Como Funciona</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-2">
            <CardHeader>
              <div className="w-12 h-12 bg-[#E8F5E9] rounded-lg flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-[#2E7D32]" />
              </div>
              <CardTitle className="text-xl">Localize Ecopontos</CardTitle>
              <CardDescription>
                Encontre pontos de coleta próximos a você usando nosso mapa interativo com filtros personalizados.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2">
            <CardHeader>
              <div className="w-12 h-12 bg-[#E8F5E9] rounded-lg flex items-center justify-center mb-4">
                <Recycle className="w-6 h-6 text-[#2E7D32]" />
              </div>
              <CardTitle className="text-xl">Descarte Corretamente</CardTitle>
              <CardDescription>
                Veja quais materiais cada ecoponto aceita, horários de funcionamento e informações de contato.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2">
            <CardHeader>
              <div className="w-12 h-12 bg-[#E8F5E9] rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-[#2E7D32]" />
              </div>
              <CardTitle className="text-xl">Acompanhe Resultados</CardTitle>
              <CardDescription>
                Gere relatórios detalhados sobre volume de materiais coletados e impacto ambiental.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>

      {/* Benefits */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">Vantagens da Plataforma</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-[#E8F5E9] border-[#2E7D32]">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-[#2E7D32]">
                <Users className="w-5 h-5" />
                Gestão Centralizada
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">
                Administre todos os ecopontos em um único lugar, com ferramentas completas de cadastro, edição e
                monitoramento.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-[#E8F5E9] border-[#2E7D32]">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-[#2E7D32]">
                <TrendingUp className="w-5 h-5" />
                Dados em Tempo Real
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">
                Acesse estatísticas atualizadas sobre coleta de materiais, volume processado e desempenho dos ecopontos.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-[#E8F5E9] border-[#2E7D32]">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-[#2E7D32]">
                <MapPin className="w-5 h-5" />
                Busca Inteligente
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">
                Filtros avançados por tipo de material, localização, horário de funcionamento e outras características.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-[#E8F5E9] border-[#2E7D32]">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-[#2E7D32]">
                <Leaf className="w-5 h-5" />
                Impacto Ambiental
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">
                Visualize o impacto positivo da reciclagem com relatórios detalhados e métricas de sustentabilidade.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Call to Action */}
      <Card className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] text-white">
        <CardHeader>
          <CardTitle className="text-2xl">Comece Agora</CardTitle>
          <CardDescription className="text-white/90">
            Explore o mapa de ecopontos, gere relatórios ou gerencie pontos de coleta.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <a
              href="/localizacoes"
              className="px-6 py-3 bg-white text-[#2E7D32] rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Ver Localizações
            </a>
            <a
              href="/relatorios"
              className="px-6 py-3 bg-white/10 text-white rounded-lg font-medium hover:bg-white/20 transition-colors border border-white/30"
            >
              Acessar Relatórios
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
