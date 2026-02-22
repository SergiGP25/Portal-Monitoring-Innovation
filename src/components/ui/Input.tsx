import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode
  error?: string
}

export function Input({ icon, error, className = '', ...props }: InputProps) {
  return (
    <div className={`input-group ${className}`}>
      {icon && <span className="input-group__icon">{icon}</span>}
      <input className="input-group__field" {...props} />
      {error && <span className="input-group__error">{error}</span>}
    </div>
  )
}
