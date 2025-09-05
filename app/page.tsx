import Navigation from "@/components/navigation"
import Image from "next/image"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <Image src="/nyxtec-logo-new.png" alt="Nyxtec Logo" width={120} height={120} className="mx-auto mb-6" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-[var(--font-space-grotesk)]">
            Innovación Tecnológica
            <span className="block text-purple-400">Sin Límites</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto font-[var(--font-dm-sans)]">
            Transformamos ideas en soluciones digitales revolucionarias. Especialistas en desarrollo de software, IA y
            ciberseguridad.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/servicios"
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105"
            >
              Explorar Servicios
            </Link>
            <Link
              href="/contacto"
              className="border-2 border-purple-500 text-purple-400 px-8 py-3 rounded-lg font-semibold hover:bg-purple-500 hover:text-white transition-all duration-300"
            >
              Contactar Ahora
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-[var(--font-space-grotesk)]">
              ¿Quiénes Somos?
            </h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto font-[var(--font-dm-sans)]">
              Somos una empresa líder en soluciones tecnológicas, comprometida con la innovación y la excelencia en cada
              proyecto que desarrollamos.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="/modern-tech-office-with-developers-working-on-comp.jpg"
                alt="Equipo Nyxtec trabajando"
                width={600}
                height={400}
                className="rounded-lg shadow-2xl"
              />
            </div>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">01</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Innovación Constante</h3>
                  <p className="text-gray-300">
                    Utilizamos las últimas tecnologías para crear soluciones que marquen la diferencia.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">02</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Calidad Garantizada</h3>
                  <p className="text-gray-300">
                    Cada proyecto pasa por rigurosos controles de calidad para asegurar la excelencia.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">03</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Soporte 24/7</h3>
                  <p className="text-gray-300">
                    Nuestro equipo está disponible las 24 horas para brindar el mejor soporte técnico.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-[var(--font-space-grotesk)]">
            Nuestros Servicios
          </h2>
          <p className="text-gray-300 text-lg mb-12 max-w-3xl mx-auto font-[var(--font-dm-sans)]">
            Ofrecemos una amplia gama de servicios tecnológicos para impulsar tu negocio hacia el futuro.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-slate-800/50 p-6 rounded-lg border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300">
              <Image
                src="/software-development-coding-on-multiple-screens-wi.jpg"
                alt="Desarrollo de Software"
                width={300}
                height={200}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold text-white mb-2">Desarrollo de Software</h3>
              <p className="text-gray-300">Aplicaciones web y móviles personalizadas con las últimas tecnologías.</p>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-lg border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300">
              <Image
                src="/ai-neural-network.png"
                alt="Inteligencia Artificial"
                width={300}
                height={200}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold text-white mb-2">Inteligencia Artificial</h3>
              <p className="text-gray-300">Soluciones de IA para automatizar y optimizar procesos empresariales.</p>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-lg border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300">
              <Image
                src="/images/cybersecurity-shield.png"
                alt="Ciberseguridad"
                width={300}
                height={200}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold text-white mb-2">Ciberseguridad</h3>
              <p className="text-gray-300">Protección integral de datos y sistemas contra amenazas digitales.</p>
            </div>
          </div>

          <Link
            href="/servicios"
            className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105"
          >
            Ver Todos los Servicios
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
