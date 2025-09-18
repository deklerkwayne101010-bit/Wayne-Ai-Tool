import React from 'react'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

interface CheckboxProps {
  id?: string
  label?: string
  checked: boolean
  onChange: (checked: boolean) => void
  className?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'rounded'
  disabled?: boolean
  description?: string
  error?: string
  required?: boolean
}

export function Checkbox({
  id,
  label,
  checked,
  onChange,
  className,
  size = 'md',
  variant = 'default',
  disabled = false,
  description,
  error,
  required = false,
  ...props
}: CheckboxProps) {
  const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  }

  const iconSizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  }

  const labelSizeClasses = {
    sm: 'text-sm',
    md: 'text-sm',
    lg: 'text-base',
  }

  return (
    <div className={cn('flex flex-col space-y-1', className)}>
      <div className="flex items-start space-x-3">
        <div className="relative flex items-center">
          <input
            type="checkbox"
            id={checkboxId}
            checked={checked}
            onChange={(e) => !disabled && onChange(e.target.checked)}
            disabled={disabled}
            required={required}
            className={cn(
              'appearance-none border-2 rounded transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-offset-2',
              'disabled:cursor-not-allowed disabled:opacity-50',
              sizeClasses[size],
              variant === 'rounded' && 'rounded-full',
              checked
                ? 'bg-blue-500 border-blue-500 text-white focus:ring-blue-500'
                : 'bg-background border-border hover:border-blue-500/50 focus:ring-blue-500',
              disabled && checked && 'bg-muted border-muted-foreground',
              disabled && !checked && 'bg-muted border-muted-foreground/50'
            )}
            {...props}
          />
          {checked && (
            <div className={cn(
              'absolute inset-0 flex items-center justify-center pointer-events-none',
              iconSizeClasses[size]
            )}>
              <Check className="text-primary-foreground drop-shadow-sm" strokeWidth={3} />
            </div>
          )}
        </div>

        {label && (
          <div className="flex-1 min-w-0">
            <label
              htmlFor={checkboxId}
              className={cn(
                'font-medium cursor-pointer select-none',
                labelSizeClasses[size],
                checked ? 'text-foreground' : 'text-muted-foreground',
                disabled && 'cursor-not-allowed opacity-60',
                'hover:text-foreground transition-colors duration-200'
              )}
            >
              {label}
              {required && <span className="text-destructive ml-1" aria-label="required">*</span>}
            </label>

            {description && (
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {description}
              </p>
            )}
          </div>
        )}
      </div>

      {error && (
        <p className="text-xs text-destructive font-medium" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

// Checkbox Group Component
interface CheckboxGroupProps {
  label?: string
  description?: string
  error?: string
  required?: boolean
  children: React.ReactNode
  className?: string
  orientation?: 'vertical' | 'horizontal'
}

export function CheckboxGroup({
  label,
  description,
  error,
  required,
  children,
  className,
  orientation = 'vertical'
}: CheckboxGroupProps) {
  return (
    <fieldset className={cn('space-y-3', className)}>
      {(label || description) && (
        <div className="space-y-1">
          {label && (
            <legend className="text-sm font-medium text-foreground">
              {label}
              {required && <span className="text-destructive ml-1" aria-label="required">*</span>}
            </legend>
          )}
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>
      )}

      <div className={cn(
        'space-y-3',
        orientation === 'horizontal' && 'flex flex-wrap gap-4 space-y-0'
      )}>
        {children}
      </div>

      {error && (
        <p className="text-xs text-destructive font-medium" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  )
}