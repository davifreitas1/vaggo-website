export function PortfolioSection() {
  const portfolioItems = [
    {
      title: "TechStart Solutions",
      description: "Consultoria em transformação digital para startup de tecnologia",
      image: "/technology-company-office.png",
    },
    {
      title: "Varejo Inovador",
      description: "Estratégia de e-commerce e otimização de vendas",
      image: "/retail-store-professional.jpg",
    },
    {
      title: "Manufatura Premium",
      description: "Processos e eficiência operacional para indústria",
      image: "/modern-manufacturing-facility.png",
    },
    {
      title: "Serviços Financeiros",
      description: "Consultoria em conformidade e gestão de riscos",
      image: "/financial-services-office.png",
    },
    {
      title: "Saúde Digital",
      description: "Plataforma de telemedicina e gestão de pacientes",
      image: "/healthcare-technology-integration.png",
    },
    {
      title: "Educação Corporativa",
      description: "Programa de desenvolvimento profissional customizado",
      image: "/corporate-training-education.jpg",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Nossa Presença</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Desenvolvemos projetos transformadores com empresas de diversos setores. Aqui estão alguns de nossos
            principais clientes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="aspect-video bg-muted overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
