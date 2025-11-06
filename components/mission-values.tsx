import { Heart, Zap, Shield, Compass } from "lucide-react"

export function MissionValues() {
  const values = [
    {
      icon: Heart,
      title: "Integridade",
      description: "Ética e transparência em todas as nossas relações",
    },
    {
      icon: Zap,
      title: "Inovação",
      description: "Buscamos constantemente novas formas de resolver problemas",
    },
    {
      icon: Shield,
      title: "Confiabilidade",
      description: "Honramos nossos compromissos e entregamos resultados",
    },
    {
      icon: Compass,
      title: "Excelência",
      description: "Padrão máximo em tudo que desenvolvemos",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mission */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">Nossa Missão</h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
            Empoderar empresas através de consultoria estratégica, inovação tecnológica e desenvolvimento de pessoas,
            criando valor sustentável e transformando desafios em oportunidades de crescimento exponencial.
          </p>
        </div>

        {/* Values */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-balance">Nossos Valores</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={index}
                  className="bg-muted p-6 rounded-lg border border-border hover:border-primary transition-colors"
                >
                  <Icon className="w-8 h-8 text-primary mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
