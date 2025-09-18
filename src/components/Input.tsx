import React, { forwardRef } from 'react'
import { cn } from '@/lib/utils'
import { Eye, EyeOff, Search, X } from 'lucide-react'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  description?: string
  error?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  clearable?: boolean
  onClear?: () => void
  containerClassName?: string
  fullWidth?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  className,
  containerClassName,
  type = 'text',
  label,
  description,
  error,
  leftIcon,
  rightIcon,
  clearable = false,
  onClear,
  fullWidth = false,
  id,
  value,
  onChange,
  ...props
}, ref) => {
  const [showPassword, setShowPassword] = React.useState(false)
  const [inputValue, setInputValue] = React.useState(value || '')

  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`
  const isPassword = type === 'password'
  const isSearch = type === 'search'

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
    onChange?.(e)
  }

  const handleClear = () => {
    setInputValue('')
    onClear?.()
    const syntheticEvent = {
      target: { value: '' }
    } as React.ChangeEvent<HTMLInputElement>
    onChange?.(syntheticEvent)
  }

  const inputType = isPassword && showPassword ? 'text' : type

  return (
    <div className={cn('space-y-2', fullWidth && 'w-full', containerClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-semibold text-foreground"
        >
          {label}
        </label>
      )}

      <div className="relative">
        {/* Left Icon */}
        {(leftIcon || isSearch) && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
            {leftIcon || <Search className="w-4 h-4" />}
          </div>
        )}

        {/* Input */}
        <input
          ref={ref}
          id={inputId}
          type={inputType}
          value={inputValue}
          onChange={handleChange}
          className={cn(
            'input',
            leftIcon || isSearch ? 'pl-10' : 'pl-3',
            (rightIcon || isPassword || (clearable && inputValue)) ? 'pr-10' : 'pr-3',
            error && 'border-destructive focus-visible:ring-destructive',
            fullWidth && 'w-full',
            className
          )}
          {...props}
        />

        {/* Right Icon / Password Toggle / Clear Button */}
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
          {/* Clear Button */}
          {clearable && inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              aria-label="Clear input"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Password Toggle */}
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          )}

          {/* Custom Right Icon */}
          {rightIcon && !isPassword && !(clearable && inputValue) && (
            <div className="text-muted-foreground">
              {rightIcon}
            </div>
          )}
        </div>
      </div>

      {/* Description */}
      {description && !error && (
        <p className="text-xs text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="text-xs text-destructive font-medium" role="alert">
          {error}
        </p>
      )}
    </div>
  )
})

Input.displayName = 'Input'

// Textarea Component
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  description?: string
  error?: string
  containerClassName?: string
  fullWidth?: boolean
  resize?: 'none' | 'vertical' | 'horizontal' | 'both'
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({
  className,
  containerClassName,
  label,
  description,
  error,
  fullWidth = false,
  resize = 'vertical',
  id,
  ...props
}, ref) => {
  const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`

  return (
    <div className={cn('space-y-2', fullWidth && 'w-full', containerClassName)}>
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-sm font-semibold text-foreground"
        >
          {label}
        </label>
      )}

      <textarea
        ref={ref}
        id={textareaId}
        className={cn(
          'flex min-h-[80px] w-full rounded-lg border border-border bg-input px-3 py-2 text-sm',
          'ring-offset-background placeholder:text-muted-foreground',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'transition-colors duration-200',
          resize === 'none' && 'resize-none',
          resize === 'vertical' && 'resize-y',
          resize === 'horizontal' && 'resize-x',
          resize === 'both' && 'resize',
          error && 'border-destructive focus-visible:ring-destructive',
          fullWidth && 'w-full',
          className
        )}
        {...props}
      />

      {/* Description */}
      {description && !error && (
        <p className="text-xs text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="text-xs text-destructive font-medium" role="alert">
          {error}
        </p>
      )}
    </div>
  )
})

Textarea.displayName = 'Textarea'

// Select Component
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  description?: string
  error?: string
  placeholder?: string
  options: Array<{ value: string; label: string; disabled?: boolean }>
  containerClassName?: string
  fullWidth?: boolean
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(({
  className,
  containerClassName,
  label,
  description,
  error,
  placeholder,
  options,
  fullWidth = false,
  id,
  ...props
}, ref) => {
  const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`

  return (
    <div className={cn('space-y-2', fullWidth && 'w-full', containerClassName)}>
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-semibold text-foreground"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          className={cn(
            'input appearance-none pr-10 cursor-pointer',
            error && 'border-destructive focus-visible:ring-destructive',
            fullWidth && 'w-full',
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>

        {/* Dropdown Arrow */}
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
          <svg
            className="w-4 h-4 text-muted-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Description */}
      {description && !error && (
        <p className="text-xs text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="text-xs text-destructive font-medium" role="alert">
          {error}
        </p>
      )}
    </div>
  )
})

Select.displayName = 'Select'