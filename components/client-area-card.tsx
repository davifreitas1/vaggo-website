import Link from "next/link"
import type React from "react"

interface ClientAreaCardProps {
  title: string
  description: string
  href: string
  icon: React.ReactNode
  variant?: "primary" | "secondary" | "tertiary"
}

export function ClientAreaCard({ title, description, href, icon, variant = "primary" }: ClientAreaCardProps) {
  const variantClasses = {
    primary: "border-2 border-primary hover:bg-primary hover:text-primary-foreground",
    secondary: "border-2 border-accent hover:bg-accent hover:text-accent-foreground",
    tertiary: "border-2 border-muted-foreground hover:bg-muted-foreground hover:text-background",
  }

  return (
    <Link href={href}>
      <div
        className={`flex flex-col items-center justify-center p-12 rounded-lg bg-card text-foreground transition-all duration-300 cursor-pointer h-full ${variantClasses[variant]}`}
      >
        <div className="mb-6 text-5xl">{icon}</div>
        <h2 className="text-2xl md:text-3xl font-bold mb-3 text-center">{title}</h2>
        <p className="text-center text-muted-foreground leading-relaxed max-w-sm">{description}</p>
      </div>
    </Link>
  )
}
