"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { FormField } from "./form-field"

export function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.email) {
      newErrors.email = "Email é obrigatório"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Email inválido"
    }

    if (!formData.password) {
      newErrors.password = "Senha é obrigatória"
    } else if (formData.password.length < 6) {
      newErrors.password = "Senha deve ter no mínimo 6 caracteres"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      console.log("Login com:", formData)
      setIsLoading(false)
      // Redirect to dashboard or show success
    }, 1000)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <FormField
        id="email"
        label="Email"
        type="email"
        placeholder="seu.email@exemplo.com"
        required
        value={formData.email}
        onChange={(value) => handleChange("email", value)}
        error={errors.email}
      />

      <FormField
        id="password"
        label="Senha"
        type="password"
        placeholder="••••••••"
        required
        value={formData.password}
        onChange={(value) => handleChange("password", value)}
        error={errors.password}
      />

      <div className="flex items-center justify-between">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.rememberMe}
            onChange={(e) => handleChange("rememberMe", e.target.checked)}
            className="w-4 h-4 border border-border rounded bg-card cursor-pointer"
          />
          <span className="text-sm text-foreground">Lembrar de mim</span>
        </label>
        <Link href="#" className="text-sm text-primary hover:text-primary/80 transition-colors">
          Esqueceu a senha?
        </Link>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity font-medium"
      >
        {isLoading ? "Entrando..." : "Entrar"}
      </button>

      <p className="text-center text-sm text-muted-foreground">
        Não tem uma conta?{" "}
        <Link href="/cadastro" className="text-primary hover:text-primary/80 transition-colors font-medium">
          Cadastre-se
        </Link>
      </p>
    </form>
  )
}
