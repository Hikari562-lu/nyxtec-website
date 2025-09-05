import Navigation from "@/components/navigation"
import Image from "next/image"
import Link from "next/link"

export default function ServiciosPage() {
  const servicios = [
    {
      titulo: "Desarrollo de Software",
      descripcion:
        "Creamos aplicaciones web y móviles personalizadas utilizando las tecnologías más avanzadas del mercado.",
      imagen: "/software-development-team-coding-modern-applicatio.jpg",
      caracteristicas: ["Aplicaciones Web", "Apps Móviles", "APIs REST", "Microservicios"],
    },
    {
      titulo: "Inteligencia Artificial",
      descripcion:
        "Implementamos soluciones de IA para automatizar procesos y generar insights valiosos para tu negocio.",
      imagen: "/artificial-intelligence-machine-learning-algorithm.jpg",
      caracteristicas: [
        "Machine Learning",
        "Procesamiento de Lenguaje Natural",
        "Visión Computacional",
        "Chatbots Inteligentes",
      ],
    },
    {
      titulo: "Ciberseguridad",
      descripcion: "Protegemos tu infraestructura digital con las mejores prácticas de seguridad y monitoreo continuo.",
      imagen: "/cybersecurity-protection-digital-shield-with-secur.jpg",
      caracteristicas: [
        "Auditorías de Seguridad",
        "Monitoreo 24/7",
        "Respuesta a Incidentes",
        "Capacitación en Seguridad",
      ],
    },
    {
      titulo: "Consultoría Tecnológica",
      descripcion:
        "Asesoramos a tu empresa en la adopción de nuevas tecnologías y la optimización de procesos digitales.",
      imagen: "/technology-consulting-meeting-with-digital-transfo.jpg",
      caracteristicas: [
        "Transformación Digital",
        "Arquitectura de Sistemas",
        "Optimización de Procesos",
        "Estrategia Tecnológica",
      ],
    },
    {
      titulo: "Cloud Computing",
      descripcion: "Migramos y optimizamos tu infraestructura en la nube para mayor escalabilidad y eficiencia.",
      imagen: "/cloud-computing-infrastructure-with-servers-and-da.jpg",
      caracteristicas: ["Migración a la Nube", "Arquitectura Serverless", "DevOps", "Monitoreo y Optimización"],
    },
    {
      titulo: "Análisis de Datos",
      descripcion:
        "Convertimos tus datos en información valiosa mediante análisis avanzados y visualizaciones interactivas.",
      imagen: "/data-analytics-dashboard-with-charts-graphs-and-bu.jpg",
      caracteristicas: ["Business Intelligence", "Dashboards Interactivos", "Análisis Predictivo", "Big Data"],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-[var(--font-space-grotesk)]">
            Nuestros
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              Servicios
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto font-[var(--font-dm-sans)]">
            Ofrecemos soluciones tecnológicas integrales para impulsar tu negocio hacia el futuro digital.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {servicios.map((servicio, index) => (
              <div
                key={index}
                className="bg-slate-800/50 rounded-lg border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 overflow-hidden"
              >
                <Image
                  src={servicio.imagen || "/placeholder.svg"}
                  alt={servicio.titulo}
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-4 font-[var(--font-space-grotesk)]">
                    {servicio.titulo}
                  </h3>
                  <p className="text-gray-300 mb-6 font-[var(--font-dm-sans)]">{servicio.descripcion}</p>
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {servicio.caracteristicas.map((caracteristica, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"></div>
                        <span className="text-sm text-gray-300">{caracteristica}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    href="/contacto"
                    className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105"
                  >
                    Solicitar Información
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-[var(--font-space-grotesk)]">
            ¿Listo para Transformar tu Negocio?
          </h2>
          <p className="text-xl text-gray-300 mb-8 font-[var(--font-dm-sans)]">
            Contáctanos hoy mismo y descubre cómo nuestras soluciones pueden impulsar tu empresa hacia el éxito.
          </p>
          <Link
            href="/contacto"
            className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105"
          >
            Contactar Ahora
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12 px-4 sm:px-6 lg:px-8 border-t border-purple-500/20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Image src="/nyxtec-logo-new.png" alt="Nyxtec Logo" width={32} height={32} />
            <span className="text-white text-lg font-bold font-[var(--font-space-grotesk)]">NYXTEC</span>
          </div>
          <p className="text-gray-400 mb-4">© 2024 Nyxtec. Todos los derechos reservados.</p>
          <p className="text-gray-500 text-sm">Innovación tecnológica sin límites</p>
        </div>
      </footer>
    </div>
  )
}
