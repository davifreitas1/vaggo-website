"use client"

interface FormFieldProps {
  id: string
  label: string
  type: string
  placeholder?: string
  required?: boolean
  value: string
  onChange: (value: string) => void
  error?: string
}

export function FormField({ id, label, type, placeholder, required = false, value, onChange, error }: FormFieldProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-destructive">*</span>}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
        required={required}
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  )
}
