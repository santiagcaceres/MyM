"use client"

import { useState } from "react"
import { Menu, X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-accent">Carpintería M&M</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#inicio" className="text-foreground hover:text-accent transition-colors">
              Inicio
            </a>
            <a href="#servicios" className="text-foreground hover:text-accent transition-colors">
              Servicios
            </a>
            <a href="#trabajos" className="text-foreground hover:text-accent transition-colors">
              Trabajos
            </a>
            <a href="#contacto" className="text-foreground hover:text-accent transition-colors">
              Contacto
            </a>
          </nav>

          {/* Contact Button */}
          <div className="hidden md:flex items-center">
            <Button
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
              onClick={() => window.open("tel:+59899452508", "_self")}
            >
              <Phone className="w-4 h-4 mr-2" />
              +598 99 452 508
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-card rounded-lg mt-2">
              <a
                href="#inicio"
                className="block px-3 py-2 text-card-foreground hover:text-accent transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Inicio
              </a>
              <a
                href="#servicios"
                className="block px-3 py-2 text-card-foreground hover:text-accent transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Servicios
              </a>
              <a
                href="#trabajos"
                className="block px-3 py-2 text-card-foreground hover:text-accent transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Trabajos
              </a>
              <a
                href="#contacto"
                className="block px-3 py-2 text-card-foreground hover:text-accent transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contacto
              </a>
              <div className="px-3 py-2">
                <Button
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                  onClick={() => {
                    window.open("tel:+59899452508", "_self")
                    setIsMenuOpen(false)
                  }}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  +598 99 452 508
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
