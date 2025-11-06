import Link from "next/link"

export function HeroSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-background to-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div className="space-y-6">
            <div className="inline-block px-3 py-1 bg-accent/10 rounded-full">
              <span className="text-sm font-medium text-accent">Bem-vindo à Agência</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Impulsione seu negócio com soluções inovadoras
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
              Transformamos ideias em estratégias tangíveis. Com expertise consolidada, nos posicionamos como parceiros
              de confiança para empresas que buscam crescimento sustentável e resultados mensuráveis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/cliente"
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity text-center font-medium"
              >
                Comece Agora
              </Link>
              <Link
                href="/sobre"
                className="px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors text-center font-medium"
              >
                Saiba Mais
              </Link>
            </div>
          </div>

          {/* Right Column - Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                <img
                  src="/professional-office-meeting.jpg"
                  alt="Reunião profissional"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                <img
                  src="/business-strategy-planning.png"
                  alt="Planejamento estratégico"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                <img
                  src="/team-collaboration-digital.jpg"
                  alt="Colaboração em equipe"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                <img
                  src="/growth-innovation-business.jpg"
                  alt="Crescimento inovador"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
