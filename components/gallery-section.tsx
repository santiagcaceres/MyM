"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const projects = [
    {
      image: "/images/kitchen-complete.jpg",
      title: "Cocina Moderna Completa",
      category: "Cocinas",
    },
    {
      image: "/images/kitchen-white.jpg",
      title: "Cocina Blanca con LED",
      category: "Cocinas",
    },
    {
      image: "/images/kitchen-modern.jpg",
      title: "Cocina con Encimera de Granito",
      category: "Cocinas",
    },
    {
      image: "/images/wardrobe-drawers.jpg",
      title: "Armario con Cajones Organizadores",
      category: "Armarios",
    },
    {
      image: "/images/wardrobe-white.jpg",
      title: "Armario Empotrado Blanco",
      category: "Armarios",
    },
    {
      image: "/images/bathroom-vanity.jpg",
      title: "Mueble de Baño con Espejo LED",
      category: "Baños",
    },
    {
      image: "/images/kitchen-cabinets.jpg",
      title: "Muebles de Cocina en Madera",
      category: "Cocinas",
    },
    {
      image: "/images/kitchen-drawers.jpg",
      title: "Cajones con Guías Telescópicas",
      category: "Cocinas",
    },
  ]

  return (
    <section id="trabajos" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Nuestros Trabajos</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Cada proyecto es único y refleja nuestro compromiso con la excelencia y el detalle
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-300"
              onClick={() => setSelectedImage(project.image)}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <p className="text-white font-medium text-sm">{project.title}</p>
                    <p className="text-white/80 text-xs">{project.category}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Modal for enlarged image */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <Button
                variant="ghost"
                size="sm"
                className="absolute -top-12 right-0 text-white hover:text-white hover:bg-white/20"
                onClick={() => setSelectedImage(null)}
              >
                <X className="w-6 h-6" />
              </Button>
              <img
                src={selectedImage || "/placeholder.svg"}
                alt="Trabajo ampliado"
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
