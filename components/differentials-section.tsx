import { CheckCircle, Lightbulb, TrendingUp, Award } from "lucide-react"

export function DifferentialsSection() {
  const differentials = [
    {
      icon: Lightbulb,
      title: "Inovação Estratégica",
      description: "Soluções criativas que transformam desafios em oportunidades de negócio",
    },
    {
      icon: Award,
      title: "Excelência Comprovada",
      description: "Equipe com expertise de 15+ anos em consultoria empresarial",
    },
    {
      icon: TrendingUp,
      title: "Resultados Mensuráveis",
      description: "Metodologia baseada em dados com ROI garantido",
    },
  ]

  const pros = [
    "Aceleração de crescimento em até 40%",
    "Redução de custos operacionais significativa",
    "Aumento de produtividade comprovado",
    "Equipe dedicada ao seu projeto",
    "Suporte contínuo e consultoria",
    "Tecnologia de ponta integrada",
    "Adaptabilidade e flexibilidade",
    "Garantia de satisfação",
  ]

  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Differentials */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-balance">Diferenciais</h2>
            <div className="space-y-6">
              {differentials.map((item, index) => {
                const Icon = item.icon
                return (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Pros */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-balance">Por que contratar</h2>
            <ul className="space-y-3">
              {pros.map((pro, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground leading-relaxed">{pro}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
