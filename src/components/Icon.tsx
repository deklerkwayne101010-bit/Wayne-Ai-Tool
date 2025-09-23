import React from 'react'
import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'

export interface IconProps {
  icon: LucideIcon
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
  color?: 'primary' | 'secondary' | 'muted' | 'accent' | 'success' | 'warning' | 'destructive' | 'foreground' | 'background'
  effect?: 'none' | 'glow' | 'spin' | 'pulse' | 'bounce' | 'bounce-gentle' | 'float' | 'shake'
  container?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  containerStyle?: 'none' | 'primary' | 'secondary' | 'accent' | 'success' | 'glass'
  className?: string
  strokeWidth?: 'thin' | 'normal' | 'thick' | 'bold'
  fill?: 'none' | 'current' | 'primary' | 'accent' | 'success' | 'warning' | 'destructive'
  onClick?: () => void
  'aria-label'?: string
  role?: string
  badge?: 'none' | 'destructive' | 'success' | 'warning' | 'primary' | 'accent'
  gradient?: 'none' | 'primary' | 'accent' | 'success'
  hoverEffect?: 'none' | 'lift' | 'scale' | 'rotate' | 'glow'
  loading?: boolean
  disabled?: boolean
}

const sizeClasses = {
  xs: 'icon-xs',
  sm: 'icon-sm',
  md: 'icon-md',
  lg: 'icon-lg',
  xl: 'icon-xl',
  '2xl': 'icon-2xl',
  '3xl': 'icon-3xl',
}

const colorClasses = {
  primary: 'icon-primary',
  secondary: 'icon-secondary',
  muted: 'icon-muted',
  accent: 'icon-accent',
  success: 'icon-success',
  warning: 'icon-warning',
  destructive: 'icon-destructive',
  foreground: 'icon-foreground',
  background: 'icon-background',
}

const effectClasses = {
  none: '',
  glow: 'icon-glow',
  spin: 'icon-spin',
  pulse: 'icon-pulse',
  bounce: 'icon-bounce',
  'bounce-gentle': 'icon-bounce-gentle',
  float: 'icon-float',
  shake: 'icon-shake',
}

const containerClasses = {
  none: '',
  xs: 'icon-container-xs',
  sm: 'icon-container-sm',
  md: 'icon-container-md',
  lg: 'icon-container-lg',
  xl: 'icon-container-xl',
  '2xl': 'icon-container-2xl',
}

const containerStyleClasses = {
  none: '',
  primary: 'icon-container-primary',
  secondary: 'icon-container-secondary',
  accent: 'icon-container-accent',
  success: 'icon-container-success',
  glass: 'icon-container-glass',
}

const strokeWidthClasses = {
  thin: 'icon-stroke-thin',
  normal: 'icon-stroke-normal',
  thick: 'icon-stroke-thick',
  bold: 'icon-stroke-bold',
}

const fillClasses = {
  none: 'icon-fill-none',
  current: 'icon-fill-current',
  primary: 'icon-fill-primary',
  accent: 'icon-fill-accent',
  success: 'icon-fill-success',
  warning: 'icon-fill-warning',
  destructive: 'icon-fill-destructive',
}

const gradientClasses = {
  none: '',
  primary: 'icon-gradient-fill',
  accent: 'icon-gradient-fill-accent',
  success: 'icon-gradient-fill-success',
}

const hoverEffectClasses = {
  none: '',
  lift: 'icon-hover-lift',
  scale: 'icon-hover-scale',
  rotate: 'icon-hover-rotate',
  glow: 'icon-hover-glow',
}

const badgeClasses = {
  none: '',
  destructive: 'icon-badge-destructive',
  success: 'icon-badge-success',
  warning: 'icon-badge-warning',
  primary: 'icon-badge-primary',
  accent: 'icon-badge-accent',
}

export function Icon({
  icon: IconComponent,
  size = 'md',
  color = 'foreground',
  effect = 'none',
  container = 'none',
  containerStyle = 'none',
  className,
  strokeWidth = 'normal',
  fill = 'none',
  onClick,
  'aria-label': ariaLabel,
  role = 'img',
  badge = 'none',
  gradient = 'none',
  hoverEffect = 'none',
  loading = false,
  disabled = false,
}: IconProps) {
  const iconElement = (
    <IconComponent
      className={cn(
        sizeClasses[size],
        colorClasses[color],
        effectClasses[effect],
        strokeWidthClasses[strokeWidth],
        fillClasses[fill],
        gradientClasses[gradient],
        hoverEffectClasses[hoverEffect],
        badgeClasses[badge],
        loading && 'icon-loading',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      aria-label={ariaLabel}
      role={role}
      onClick={disabled ? undefined : onClick}
    />
  )

  if (container === 'none') {
    return iconElement
  }

  return (
    <div
      className={cn(
        containerClasses[container],
        containerStyleClasses[containerStyle],
        loading && 'icon-loading-overlay',
        disabled && 'opacity-50 cursor-not-allowed',
        onClick && 'cursor-pointer'
      )}
      onClick={disabled ? undefined : onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel}
    >
      {iconElement}
    </div>
  )
}

// Icon Button Component
export interface IconButtonProps extends Omit<IconProps, 'container' | 'containerStyle'> {
  variant?: 'default' | 'primary' | 'accent' | 'success' | 'destructive'
  tooltip?: string
}

export function IconButton({
  variant = 'default',
  tooltip,
  onClick,
  disabled = false,
  ...iconProps
}: IconButtonProps) {
  const variantClasses = {
    default: 'icon-button',
    primary: 'icon-button-primary',
    accent: 'icon-button-accent',
    success: 'icon-button-success',
    destructive: 'icon-button-destructive',
  }

  return (
    <button
      className={cn(
        variantClasses[variant],
        disabled && 'opacity-50 cursor-not-allowed'
      )}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      title={tooltip}
      aria-label={iconProps['aria-label'] || tooltip}
    >
      <Icon {...iconProps} />
    </button>
  )
}

// Icon with Label Component
export interface IconWithLabelProps extends IconProps {
  label: string
  direction?: 'horizontal' | 'vertical'
  labelClassName?: string
}

export function IconWithLabel({
  label,
  direction = 'horizontal',
  labelClassName,
  ...iconProps
}: IconWithLabelProps) {
  const directionClasses = {
    horizontal: 'icon-with-text',
    vertical: 'icon-with-text-vertical',
  }

  return (
    <div className={cn(directionClasses[direction])}>
      <Icon {...iconProps} />
      <span className={cn('icon-label', labelClassName)}>{label}</span>
    </div>
  )
}

// Icon Badge Component
export interface IconBadgeProps extends IconProps {
  count?: number
  maxCount?: number
  showZero?: boolean
}

export function IconBadge({
  count = 0,
  maxCount = 99,
  showZero = false,
  ...iconProps
}: IconBadgeProps) {
  if (!showZero && count === 0) {
    return <Icon {...iconProps} />
  }

  const displayCount = count > maxCount ? `${maxCount}+` : count.toString()

  return (
    <div className="icon-badge">
      <Icon {...iconProps} />
      <span className="absolute -top-2 -right-2 bg-destructive text-white text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
        {displayCount}
      </span>
    </div>
  )
}

// Icon Labeled Component (for forms and UI elements)
export interface IconLabeledProps extends IconProps {
  label: string
  description?: string
  required?: boolean
  error?: boolean
}

export function IconLabeled({
  label,
  description,
  required = false,
  error = false,
  ...iconProps
}: IconLabeledProps) {
  return (
    <div className="icon-labeled">
      <Icon {...iconProps} />
      <div className="icon-label-container">
        <span className={cn(
          'icon-label',
          error && 'text-destructive'
        )}>
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </span>
        {description && (
          <span className="text-xs text-muted-foreground mt-1">
            {description}
          </span>
        )}
      </div>
    </div>
  )
}