import Link from "next/link"
import { ClientAreaCard } from "@/components/client-area-card"
import { LogIn, UserPlus, Handshake } from "lucide-react"

export default function ClientePage() {
  return (
    <div className="min-h-screen py-16 md:py-24 bg-gradient-to-br from-background to-muted">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
            Área do Cliente
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Bem-vindo ao portal de clientes. Escolha a opção que melhor se aplica à sua situação.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ClientAreaCard
            title="Já sou um Cliente"
            description="Acesse sua conta existente com suas credenciais de login"
            href="/login"
            icon={<LogIn className="w-16 h-16" />}
            variant="primary"
          />

          <ClientAreaCard
            title="Novo Cadastro"
            description="Crie uma nova conta e comece sua jornada conosco hoje mesmo"
            href="/cadastro"
            icon={<UserPlus className="w-16 h-16" />}
            variant="secondary"
          />

          <ClientAreaCard
            title="Tenho Convênio"
            description="Se você possui um convênio corporativo, acesse aqui"
            href="#convenio"
            icon={<Handshake className="w-16 h-16" />}
            variant="tertiary"
          />
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-card border border-border rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Precisa de ajuda?</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Se encontrar dificuldades ao fazer login ou deseja obter mais informações sobre nossos serviços, entre em
            contato com nossa equipe de suporte.
          </p>
          <Link
            href="mailto:suporte@agencia.com"
            className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
          >
            Contatar Suporte
          </Link>
        </div>
      </div>
    </div>
  )
}
