export function TeamSection() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <div className="aspect-square bg-muted rounded-lg overflow-hidden order-2 md:order-1">
            <img
              src="/placeholder.svg?key=team-collaboration-photo"
              alt="Equipe colaborando"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Column - Text */}
          <div className="space-y-6 order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight text-balance">O Time</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Nosso time é composto por profissionais altamente qualificados, com experiência em empresas Fortune 500,
                startups de tecnologia e organizações públicas. Cada membro traz perspectivas únicas e expertise
                especializada.
              </p>
              <p>
                Valorizamos a diversidade de pensamento, criatividade e paixão pela excelência. Nossa cultura
                organizacional promove aprendizado contínuo, colaboração autêntica e desenvolvimento pessoal de todos os
                integrantes.
              </p>
              <p>
                O que realmente nos diferencia é a capacidade de trabalhar em perfeita sintonia, compreendendo
                profundamente o contexto do cliente e entregando soluções que vão além das expectativas iniciais. Cada
                projeto é uma oportunidade de criar impacto real.
              </p>
              <div className="pt-4 border-t border-border">
                <p className="font-semibold text-foreground">
                  Competências principais: Estratégia, Tecnologia, Processos, Gestão de Mudança, Liderança, Inovação
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
