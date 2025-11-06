import { RegistrationForm } from "@/components/registration-form"

export default function CadastroPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4">
      <div className="w-full max-w-md">
        {/* Card Container */}
        <div className="bg-card border border-border rounded-lg shadow-lg p-8 space-y-8">
          {/* Logo Section */}
          <div className="flex flex-col items-center space-y-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">A</span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">Agência</h1>
            <p className="text-sm text-muted-foreground text-center">Crie sua conta para acessar a área do cliente</p>
          </div>

          {/* Form */}
          <RegistrationForm />

          {/* Footer Text */}
          <p className="text-center text-xs text-muted-foreground">
            Ao se cadastrar, você concorda com nossos Termos de Serviço e Política de Privacidade
          </p>
        </div>
      </div>
    </div>
  )
}
