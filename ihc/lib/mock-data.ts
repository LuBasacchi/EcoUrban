export interface Ecoponto {
  id: string
  name: string
  address: string
  city: string
  state: string
  zipCode: string
  lat: number
  lng: number
  materials: string[]
  hours: string
  phone: string
  email: string
  capacity: string
  status: "active" | "inactive" | "maintenance"
}

export const mockEcopontos: Ecoponto[] = [
  {
    id: "1",
    name: "Ecoponto Centro",
    address: "Rua das Flores, 123",
    city: "São Paulo",
    state: "SP",
    zipCode: "01234-567",
    lat: -23.5505,
    lng: -46.6333,
    materials: ["Papel", "Plástico", "Metal", "Vidro"],
    hours: "Segunda a Sexta: 8h às 18h",
    phone: "(11) 1234-5678",
    email: "centro@ecopontos.com",
    capacity: "Grande",
    status: "active",
  },
  {
    id: "2",
    name: "Ecoponto Vila Mariana",
    address: "Av. Domingos de Morais, 456",
    city: "São Paulo",
    state: "SP",
    zipCode: "04010-100",
    lat: -23.5889,
    lng: -46.6389,
    materials: ["Papel", "Plástico", "Eletrônicos"],
    hours: "Segunda a Sábado: 7h às 19h",
    phone: "(11) 2345-6789",
    email: "vilamariana@ecopontos.com",
    capacity: "Média",
    status: "active",
  },
  {
    id: "3",
    name: "Ecoponto Pinheiros",
    address: "Rua dos Pinheiros, 789",
    city: "São Paulo",
    state: "SP",
    zipCode: "05422-001",
    lat: -23.5629,
    lng: -46.6825,
    materials: ["Papel", "Vidro", "Metal", "Óleo de Cozinha"],
    hours: "Segunda a Sexta: 9h às 17h",
    phone: "(11) 3456-7890",
    email: "pinheiros@ecopontos.com",
    capacity: "Grande",
    status: "active",
  },
  {
    id: "4",
    name: "Ecoponto Mooca",
    address: "Rua da Mooca, 321",
    city: "São Paulo",
    state: "SP",
    zipCode: "03164-000",
    lat: -23.5475,
    lng: -46.5975,
    materials: ["Plástico", "Metal", "Eletrônicos", "Pilhas e Baterias"],
    hours: "Segunda a Sexta: 8h às 16h",
    phone: "(11) 4567-8901",
    email: "mooca@ecopontos.com",
    capacity: "Pequena",
    status: "maintenance",
  },
  {
    id: "5",
    name: "Ecoponto Santana",
    address: "Av. Cruzeiro do Sul, 654",
    city: "São Paulo",
    state: "SP",
    zipCode: "02031-000",
    lat: -23.5089,
    lng: -46.6289,
    materials: ["Papel", "Plástico", "Vidro", "Orgânicos"],
    hours: "Todos os dias: 6h às 20h",
    phone: "(11) 5678-9012",
    email: "santana@ecopontos.com",
    capacity: "Grande",
    status: "active",
  },
]

export const allMaterials = [
  "Papel",
  "Plástico",
  "Metal",
  "Vidro",
  "Eletrônicos",
  "Pilhas e Baterias",
  "Óleo de Cozinha",
  "Orgânicos",
]

const STORAGE_KEY = "ecopontos_data"

export function getEcopontos(): Ecoponto[] {
  if (typeof window === "undefined") return mockEcopontos

  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch {
      return mockEcopontos
    }
  }

  // Initialize localStorage with mock data on first load
  localStorage.setItem(STORAGE_KEY, JSON.stringify(mockEcopontos))
  return mockEcopontos
}

export function updateEcoponto(id: string, data: Partial<Ecoponto>): boolean {
  if (typeof window === "undefined") return false

  const ecopontos = getEcopontos()
  const index = ecopontos.findIndex((e) => e.id === id)

  if (index === -1) return false

  ecopontos[index] = { ...ecopontos[index], ...data }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ecopontos))
  return true
}

export function deleteEcoponto(id: string): boolean {
  if (typeof window === "undefined") return false

  const ecopontos = getEcopontos()
  const filtered = ecopontos.filter((e) => e.id !== id)

  if (filtered.length === ecopontos.length) return false

  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
  return true
}

export function addEcoponto(ecoponto: Ecoponto): boolean {
  if (typeof window === "undefined") return false

  const ecopontos = getEcopontos()
  ecopontos.push(ecoponto)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ecopontos))
  return true
}
