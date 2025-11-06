export function AboutHero() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-background to-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <div className="aspect-square bg-muted rounded-lg overflow-hidden">
            <img
              src="/placeholder.svg?key=office-team-photo"
              alt="Escritório e equipe da Agência"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Column - Text */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight text-balance">
              Sobre a Agência
            </h1>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                Fundada em 2010, a Agência nasceu da visão de transformar a forma como as empresas enfrentam seus
                desafios estratégicos. O que começou como um pequeno núcleo de consultores apaixonados por inovação
                evoluiu para uma instituição de referência no mercado.
              </p>
              <p>
                Ao longo dos anos, desenvolvemos expertise em múltiplos segmentos, trabalhando com startups em fase de
                aceleração e corporações multinacionais. Nossa jornada é marcada por histórias de transformação,
                processos otimizados e negócios que crescem exponencialmente com nossa parceria.
              </p>
              <p>
                Hoje, somos reconhecidos por nossa abordagem consultiva humanizada, metodologia comprovada e capacidade
                de adaptação às realidades mais complexas do mercado brasileiro e internacional.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
