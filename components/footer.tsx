export default function Footer() {
  return (
    <footer className="bg-accent text-accent-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Carpintería M&M</h3>
            <p className="text-accent-foreground/80 text-pretty">
              Especialistas en muebles de calidad artesanal. Transformamos tus espacios con diseños únicos y acabados
              impecables.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2 text-accent-foreground/80">
              <li>Muebles de Cocina</li>
              <li>Armarios Empotrados</li>
              <li>Muebles de Baño</li>
              <li>Instalación Profesional</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto</h4>
            <div className="space-y-2 text-accent-foreground/80">
              <p>📞 +598 99 452 508</p>
              <p>🕒 Lun-Vie: 8:00-18:00</p>
              <p>🕒 Sáb: 8:00-14:00</p>
            </div>
          </div>
        </div>

        <div className="border-t border-accent-foreground/20 mt-8 pt-8 text-center">
          <p className="text-accent-foreground/60">© 2024 Carpintería M&M. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
