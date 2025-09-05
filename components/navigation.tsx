"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="bg-slate-900/95 backdrop-blur-sm border-b border-purple-500/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-3">
            <Image src="/nyxtec-logo-new.png" alt="Nyxtec Logo" width={40} height={40} className="w-10 h-10" />
            <span className="text-white text-xl font-bold font-[var(--font-space-grotesk)]">NYXTEC</span>
          </Link>

          <div className="flex space-x-8">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors hover:text-purple-400 ${
                pathname === "/" ? "text-purple-400" : "text-gray-300"
              }`}
            >
              Inicio
            </Link>
            <Link
              href="/servicios"
              className={`text-sm font-medium transition-colors hover:text-purple-400 ${
                pathname === "/servicios" ? "text-purple-400" : "text-gray-300"
              }`}
            >
              Servicios
            </Link>
            <Link
              href="/contacto"
              className={`text-sm font-medium transition-colors hover:text-purple-400 ${
                pathname === "/contacto" ? "text-purple-400" : "text-gray-300"
              }`}
            >
              Contacto
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
