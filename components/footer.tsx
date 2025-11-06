import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">A</span>
              </div>
              <span className="font-bold text-lg">Agência</span>
            </div>
            <p className="text-gray-400 text-sm">© 2025 Agência. Todos os direitos reservados.</p>
          </div>

          {/* Navigation Links */}
          <div className="flex justify-center">
            <div className="space-y-2">
              <h3 className="font-semibold text-white mb-3">Links</h3>
              <Link href="/sobre" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Sobre Nós
              </Link>
              <Link href="#" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Trabalhe Conosco
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="text-right">
            <h3 className="font-semibold text-white mb-3">Contato</h3>
            <p className="text-gray-400 text-sm">
              <a href="mailto:contato@agencia.com" className="hover:text-white transition-colors">
                contato@agencia.com
              </a>
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-gray-400 text-xs">Desenvolvido com precisão e inovação</p>
        </div>
      </div>
    </footer>
  )
}
