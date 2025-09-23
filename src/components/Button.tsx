import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'success' | 'gradient' | 'glass' | 'accent'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  children: React.ReactNode
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  fullWidth?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading

  const baseClasses = cn(
    'inline-flex items-center justify-center font-semibold transition-all duration-300',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
    'active:scale-[0.98] transform hover-lift',
    fullWidth && 'w-full'
  )

  const variantClasses = {
    primary: cn(
      'btn-primary text-white shadow-lg hover:shadow-xl',
      'border border-primary/20'
    ),
    secondary: cn(
      'btn-secondary text-white shadow-lg hover:shadow-xl',
      'border border-secondary/20'
    ),
    outline: cn(
      'btn-outline border-2 shadow-sm hover:shadow-md',
      'focus-visible:ring-primary'
    ),
    ghost: cn(
      'btn-ghost hover:bg-accent/50',
      'focus-visible:ring-primary'
    ),
    destructive: cn(
      'btn-destructive text-white shadow-lg hover:shadow-xl',
      'border border-destructive/20'
    ),
    success: cn(
      'btn-success text-white shadow-lg hover:shadow-xl',
      'border border-green-500/20'
    ),
    gradient: cn(
      'btn-gradient text-white shadow-lg hover:shadow-xl',
      'border border-primary/20'
    ),
    glass: cn(
      'glass-button text-white shadow-lg hover:shadow-xl',
      'border border-white/20'
    ),
    accent: cn(
      'btn-accent text-white shadow-lg hover:shadow-xl',
      'border border-accent/20'
    ),
  }

  const sizeClasses = {
    xs: 'h-7 px-2 text-xs rounded-md gap-1',
    sm: 'h-8 px-3 text-sm rounded-md gap-1.5',
    md: 'h-10 px-4 text-sm rounded-lg gap-2',
    lg: 'h-11 px-6 text-base rounded-lg gap-2',
    xl: 'h-12 px-8 text-lg rounded-xl gap-2.5',
  }

  const iconSizeClasses = {
    xs: 'h-3 w-3',
    sm: 'h-3.5 w-3.5',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
    xl: 'h-6 w-6',
  }

  return (
    <button
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      disabled={isDisabled}
      {...props}
    >
      {loading && (
        <Loader2 className={cn('animate-spin', iconSizeClasses[size])} />
      )}
      {!loading && leftIcon && (
        <span className={iconSizeClasses[size]}>{leftIcon}</span>
      )}
      <span className={loading ? 'ml-2' : ''}>{children}</span>
      {!loading && rightIcon && (
        <span className={iconSizeClasses[size]}>{rightIcon}</span>
      )}
    </button>
  )
}

// Compound component for button groups
interface ButtonGroupProps {
  children: React.ReactNode
  variant?: 'horizontal' | 'vertical'
  className?: string
}

export function ButtonGroup({ children, variant = 'horizontal', className }: ButtonGroupProps) {
  return (
    <div
      className={cn(
        'inline-flex',
        variant === 'horizontal' ? 'flex-row' : 'flex-col',
        'rounded-lg shadow-sm',
        className
      )}
    >
      {children}
    </div>
  )
}