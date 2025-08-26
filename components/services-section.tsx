import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChefHat, Home, Bath } from "lucide-react"

export default function ServicesSection() {
  const services = [
    {
      icon: ChefHat,
      title: "Muebles de Cocina",
      description:
        "Diseñamos y fabricamos cocinas modernas con acabados de primera calidad. Cajones con guías telescópicas, encimeras de granito y diseños personalizados.",
      features: ["Diseño personalizado", "Materiales de calidad", "Instalación profesional", "Garantía completa"],
    },
    {
      icon: Home,
      title: "Armarios Empotrados",
      description:
        "Maximiza el espacio de tu hogar con nuestros armarios empotrados. Soluciones inteligentes de almacenamiento con acabados impecables.",
      features: [
        "Aprovechamiento máximo del espacio",
        "Cajones organizadores",
        "Puertas corredizas",
        "Iluminación LED",
      ],
    },
    {
      icon: Bath,
      title: "Muebles de Baño",
      description:
        "Transforma tu baño con nuestros muebles resistentes a la humedad. Diseños elegantes con espejos iluminados y almacenamiento inteligente.",
      features: ["Resistente a la humedad", "Espejos con iluminación", "Cajones suaves", "Diseños modernos"],
    },
  ]

  return (
    <section id="servicios" className="py-20 bg-primary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4 text-balance">
            Nuestros Servicios
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Ofrecemos soluciones completas de carpintería con los más altos estándares de calidad y diseño
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-4">
                  <service.icon className="w-8 h-8 text-accent-foreground" />
                </div>
                <CardTitle className="text-xl text-card-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-card-foreground/80 mb-4 text-pretty">
                  {service.description}
                </CardDescription>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-card-foreground/70">
                      <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
