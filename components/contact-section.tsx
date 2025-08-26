"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, MessageCircle, Clock } from "lucide-react"

export default function ContactSection() {
  return (
    <section id="contacto" className="py-20 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary-foreground mb-4 text-balance">Contactanos</h2>
          <p className="text-lg text-secondary-foreground/80 max-w-2xl mx-auto text-pretty">
            ¿Tienes un proyecto en mente? Contáctanos para una consulta gratuita y presupuesto sin compromiso
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center text-card-foreground">
                  <Phone className="w-5 h-5 mr-3 text-accent" />
                  Teléfono
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-card-foreground/80 mb-4">Llámanos directamente para consultas inmediatas</p>
                <Button
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  onClick={() => window.open("tel:+59899452508", "_self")}
                >
                  +598 99 452 508
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center text-card-foreground">
                  <MessageCircle className="w-5 h-5 mr-3 text-accent" />
                  WhatsApp
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-card-foreground/80 mb-4">
                  Envíanos fotos de tu espacio y recibe una cotización rápida
                </p>
                <Button
                  variant="outline"
                  className="border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
                  onClick={() => window.open("https://wa.me/59899452508", "_blank")}
                >
                  Abrir WhatsApp
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center text-card-foreground">
                  <Clock className="w-5 h-5 mr-3 text-accent" />
                  Horarios de Atención
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-card-foreground/80">
                  <p>
                    <strong>Lunes a Viernes:</strong> 8:00 - 18:00
                  </p>
                  <p>
                    <strong>Sábados:</strong> 8:00 - 14:00
                  </p>
                  <p>
                    <strong>Domingos:</strong> Solo emergencias
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA Section */}
          <div className="bg-card rounded-lg p-8 border border-border">
            <h3 className="text-2xl font-bold text-card-foreground mb-4 text-balance">
              ¿Listo para transformar tu espacio?
            </h3>
            <p className="text-card-foreground/80 mb-6 text-pretty">
              Ofrecemos consulta gratuita y presupuesto sin compromiso. Nuestro equipo de expertos visitará tu hogar
              para evaluar el proyecto y brindarte la mejor solución.
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                <p className="text-card-foreground/70">Consulta gratuita a domicilio</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                <p className="text-card-foreground/70">Presupuesto detallado sin compromiso</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                <p className="text-card-foreground/70">Garantía en todos nuestros trabajos</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                <p className="text-card-foreground/70">Financiación disponible</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button
                className="bg-accent hover:bg-accent/90 text-accent-foreground flex-1"
                onClick={() => window.open("tel:+59899452508", "_self")}
              >
                <Phone className="w-4 h-4 mr-2" />
                Llamar Ahora
              </Button>
              <Button
                variant="outline"
                className="border-accent text-accent hover:bg-accent hover:text-accent-foreground flex-1 bg-transparent"
                onClick={() => window.open("https://wa.me/59899452508", "_blank")}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
