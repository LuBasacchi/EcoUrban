"use client"

import { useEffect, useRef } from "react"
import type { Ecoponto } from "@/lib/mock-data"

interface MapComponentProps {
  ecopontos: Ecoponto[]
  selectedId?: string
  onMarkerClick?: (id: string) => void
}

export function MapComponent({ ecopontos, selectedId, onMarkerClick }: MapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // This is a placeholder for a real map implementation
    // In production, you would use libraries like Leaflet or Google Maps
    console.log("[v0] Map would render with ecopontos:", ecopontos)
  }, [ecopontos])

  return (
    <div ref={mapRef} className="w-full h-full bg-[#E8F5E9] rounded-lg relative overflow-hidden">
      {/* Placeholder map visualization */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-24 h-24 bg-[#2E7D32] rounded-full mx-auto flex items-center justify-center">
            <svg
              className="w-12 h-12 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
              />
            </svg>
          </div>
          <div>
            <p className="text-lg font-semibold text-[#2E7D32]">Mapa Interativo</p>
            <p className="text-sm text-muted-foreground">{ecopontos.length} ecopontos encontrados</p>
          </div>
          {/* Visual representation of markers */}
          <div className="grid grid-cols-3 gap-4 mt-8 max-w-md mx-auto">
            {ecopontos.slice(0, 6).map((eco, index) => (
              <button
                key={eco.id}
                onClick={() => onMarkerClick?.(eco.id)}
                className={`p-3 rounded-lg transition-all ${
                  selectedId === eco.id
                    ? "bg-[#2E7D32] text-white scale-110"
                    : "bg-white text-[#2E7D32] hover:bg-[#E8F5E9]"
                }`}
                title={eco.name}
              >
                <svg
                  className="w-6 h-6 mx-auto"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
