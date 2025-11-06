"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { FormField } from "./form-field"

interface FieldConfig {
  id: string
  label: string
  type: string
  placeholder?: string
  required: boolean
}

const formFields: FieldConfig[] = [
  {
    id: "email",
    label: "Email",
    type: "email",
    placeholder: "seu.email@exemplo.com",
    required: true,
  },
  {
    id: "phone",
    label: "Telefone",
    type: "tel",
    placeholder: "(XX) XXXXX-XXXX",
    required: true,
  },
  {
    id: "password",
    label: "Senha",
    type: "password",
    placeholder: "••••••••",
    required: true,
  },
  {
    id: "confirmPassword",
    label: "Confirmar Senha",
    type: "password",
    placeholder: "••••••••",
    required: true,
  },
]

export function RegistrationForm() {
  const [formData, setFormData] = useState(
    formFields.reduce(
      (acc, field) => {
        acc[field.id] = ""
        return acc
      },
      {} as Record<string, string>,
    ),
  )
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (field: string, value: string) => {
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

    if (!formData.phone) {
      newErrors.phone = "Telefone é obrigatório"
    }

    if (!formData.password) {
      newErrors.password = "Senha é obrigatória"
    } else if (formData.password.length < 6) {
      newErrors.password = "Senha deve ter no mínimo 6 caracteres"
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirmação de senha é obrigatória"
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "As senhas não conferem"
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
      console.log("Cadastro com:", formData)
      setIsLoading(false)
      // Redirect to dashboard or show success
    }, 1000)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {formFields.map((field) => (
        <FormField
          key={field.id}
          id={field.id}
          label={field.label}
          type={field.type}
          placeholder={field.placeholder}
          required={field.required}
          value={formData[field.id]}
          onChange={(value) => handleChange(field.id, value)}
          error={errors[field.id]}
        />
      ))}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity font-medium"
      >
        {isLoading ? "Criando conta..." : "Cadastrar"}
      </button>

      <p className="text-center text-sm text-muted-foreground">
        Já tem uma conta?{" "}
        <Link href="/login" className="text-primary hover:text-primary/80 transition-colors font-medium">
          Faça login
        </Link>
      </p>
    </form>
  )
}
