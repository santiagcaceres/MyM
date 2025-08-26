"use client"

import { Button } from "@/components/ui/button"
import { Phone, MessageCircle } from "lucide-react"

export default function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/kitchen-complete.jpg"
          alt="Cocina moderna Carpintería M&M"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-balance">Carpintería M&M</h1>
        <p className="text-xl sm:text-2xl lg:text-3xl mb-4 text-balance">Muebles de Calidad Artesanal</p>
        <p className="text-lg sm:text-xl mb-8 text-pretty max-w-2xl mx-auto">
          Especialistas en fabricación e instalación de muebles de cocina, armarios empotrados y muebles de baño.
          Transformamos tus espacios con diseños únicos y acabados impecables.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-3"
            onClick={() => window.open("tel:+59899452508", "_self")}
          >
            <Phone className="w-5 h-5 mr-2" />
            Llamar Ahora
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-accent text-lg px-8 py-3 bg-transparent"
            onClick={() => window.open("https://wa.me/59899452508", "_blank")}
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            WhatsApp
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  )
}
