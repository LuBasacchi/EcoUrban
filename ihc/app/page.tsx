import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, MapPin, BarChart3, Users, Recycle, TrendingUp, Shield, Clock } from "lucide-react"
import { LandingSidebar } from "@/components/landing-sidebar"

export default function LandingPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <LandingSidebar />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9]">
        <div className="max-w-6xl mx-auto p-8 space-y-12">
          {/* Hero Section */}
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-[#2E7D32] rounded-full flex items-center justify-center mx-auto mb-6">
              <Leaf className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-[#2E7D32] mb-4">Bem-vindo ao EcoUrban</h1>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
              Plataforma completa para gerenciamento e localização de pontos de coleta de materiais recicláveis. Conecte
              comunidades, facilite a reciclagem e promova um futuro mais sustentável.
            </p>
          </div>

          {/* Como Funciona Section */}
          <div>
            <h2 className="text-3xl font-bold text-[#2E7D32] mb-6 text-center">Como Funciona</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-white/95 backdrop-blur border-2 border-[#2E7D32]/30">
                <CardHeader>
                  <MapPin className="w-12 h-12 text-[#2E7D32] mb-4" />
                  <CardTitle className="text-xl text-[#2E7D32]">Localize Ecopontos</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-foreground/70">
                    Encontre facilmente pontos de coleta próximos a você através do mapa interativo com filtros por tipo
                    de material.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="bg-white/95 backdrop-blur border-2 border-[#2E7D32]/30">
                <CardHeader>
                  <Recycle className="w-12 h-12 text-[#2E7D32] mb-4" />
                  <CardTitle className="text-xl text-[#2E7D32]">Gerencie Coletas</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-foreground/70">
                    Administre ecopontos, acompanhe materiais coletados e mantenha informações sempre atualizadas.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="bg-white/95 backdrop-blur border-2 border-[#2E7D32]/30">
                <CardHeader>
                  <BarChart3 className="w-12 h-12 text-[#2E7D32] mb-4" />
                  <CardTitle className="text-xl text-[#2E7D32]">Analise Dados</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-foreground/70">
                    Gere relatórios detalhados sobre coletas, visualize estatísticas e tome decisões baseadas em dados.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Vantagens Section */}
          <div>
            <h2 className="text-3xl font-bold text-[#2E7D32] mb-6 text-center">Vantagens da Plataforma</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/95 backdrop-blur border-2 border-[#2E7D32]/30">
                <CardHeader>
                  <Users className="w-10 h-10 text-[#2E7D32] mb-3" />
                  <CardTitle className="text-lg text-[#2E7D32]">Fácil Acesso</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-foreground/70">
                    Interface intuitiva para usuários e administradores
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="bg-white/95 backdrop-blur border-2 border-[#2E7D32]/30">
                <CardHeader>
                  <TrendingUp className="w-10 h-10 text-[#2E7D32] mb-3" />
                  <CardTitle className="text-lg text-[#2E7D32]">Dados em Tempo Real</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-foreground/70">
                    Informações atualizadas sobre disponibilidade e capacidade
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="bg-white/95 backdrop-blur border-2 border-[#2E7D32]/30">
                <CardHeader>
                  <Shield className="w-10 h-10 text-[#2E7D32] mb-3" />
                  <CardTitle className="text-lg text-[#2E7D32]">Seguro e Confiável</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-foreground/70">Dados protegidos e sistema estável</CardDescription>
                </CardContent>
              </Card>

              <Card className="bg-white/95 backdrop-blur border-2 border-[#2E7D32]/30">
                <CardHeader>
                  <Clock className="w-10 h-10 text-[#2E7D32] mb-3" />
                  <CardTitle className="text-lg text-[#2E7D32]">Disponível 24/7</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-foreground/70">
                    Acesse informações a qualquer hora, de qualquer lugar
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Stats Section */}
          <div className="bg-white/95 backdrop-blur border-2 border-[#2E7D32]/30 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-[#2E7D32] mb-8 text-center">Impacto da Plataforma</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-[#2E7D32] mb-2">500+</div>
                <div className="text-foreground/70">Ecopontos Cadastrados</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#2E7D32] mb-2">10k+</div>
                <div className="text-foreground/70">Toneladas Recicladas</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#2E7D32] mb-2">50k+</div>
                <div className="text-foreground/70">Usuários Ativos</div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center py-12">
            <Card className="max-w-2xl mx-auto bg-[#2E7D32] text-white border-none">
              <CardHeader>
                <CardTitle className="text-3xl mb-4">Pronto para Começar?</CardTitle>
                <CardDescription className="text-white/90 text-lg">
                  Junte-se a nós na missão de tornar a reciclagem mais acessível e eficiente para todos.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-white/80">
                  Use os botões na barra lateral para fazer login ou criar uma nova conta e começar a gerenciar
                  ecopontos hoje mesmo.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
