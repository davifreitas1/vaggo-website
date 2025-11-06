import Link from "next/link"

export function CtaSection() {
  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight text-balance">
              Pronto para transformar seu negócio?
            </h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto leading-relaxed">
              Nossa equipe está aguardando para entender seus desafios e apresentar soluções personalizadas que
              impulsionem seu crescimento.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Link
              href="/cliente"
              className="px-8 py-3 bg-primary-foreground text-primary rounded-lg hover:opacity-90 transition-opacity font-semibold"
            >
              Entrar em Contato
            </Link>
            <Link
              href="/cliente"
              className="px-8 py-3 border-2 border-primary-foreground text-primary-foreground rounded-lg hover:bg-primary-foreground hover:text-primary transition-colors font-semibold"
            >
              Ir para Área do Cliente
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
