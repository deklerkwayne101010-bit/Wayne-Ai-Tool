'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Home,
  FileText,
  Image,
  Users,
  CreditCard,
  Settings,
  Menu,
  X,
  Palette,
  Sparkles,
  BarChart3
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
}

const navigationItems = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: Home,
    description: 'Overview & Analytics',
    badge: null,
  },
  {
    name: 'AI Property Descriptions',
    href: '/property/description',
    icon: FileText,
    description: 'Generate compelling descriptions',
    badge: 'Popular',
  },
  {
    name: 'Photo Enhancement',
    href: '/photos/enhance',
    icon: Image,
    description: 'AI-powered photo editing',
    badge: null,
  },
  {
    name: 'Design Editor',
    href: '/design-editor',
    icon: Palette,
    description: 'Create marketing materials',
    badge: 'New',
  },
  {
    name: 'CRM',
    href: '/crm',
    icon: Users,
    description: 'Manage leads & clients',
    badge: null,
  },
  {
    name: 'Credits',
    href: '/credits',
    icon: CreditCard,
    description: 'Purchase & manage credits',
    badge: null,
  },
  {
    name: 'Settings',
    href: '/dashboard/settings',
    icon: Settings,
    description: 'Account & preferences',
    badge: null,
  },
]

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname()

  return (
    <>
      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg z-50 shadow-lg"
      >
        Skip to main content
      </a>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onToggle}
          role="presentation"
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-72 bg-card border-r border-border shadow-2xl transform transition-all duration-300 ease-in-out lg:relative lg:translate-x-0 lg:shadow-none',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between h-20 px-6 border-b border-border bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center shadow-lg">
                <Sparkles className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-card animate-pulse"></div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground leading-tight">
                Wayne's AI
              </h2>
              <p className="text-xs text-muted-foreground font-medium">
                Real Estate Suite
              </p>
            </div>
          </div>
          <button
            onClick={onToggle}
            className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent lg:hidden transition-all duration-200 hover:scale-105"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 mt-6 px-4 pb-4 overflow-y-auto" role="navigation" aria-label="Main navigation">
          <div className="space-y-2">
            {navigationItems.map((item, index) => {
              const isActive = pathname === item.href
              return (
                <div key={item.name} className="animate-slide-in-left" style={{ animationDelay: `${index * 50}ms` }}>
                  <Link
                    href={item.href}
                    className={cn(
                      'group relative flex items-center px-4 py-4 text-sm font-medium rounded-2xl transition-all duration-300 overflow-hidden',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
                      'hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]',
                      isActive
                        ? 'bg-gradient-to-r from-primary/10 via-primary/15 to-primary/10 text-primary border border-primary/20 shadow-md'
                        : 'text-muted-foreground hover:bg-accent hover:text-foreground hover:translate-x-1'
                    )}
                    onClick={() => {
                      // Close sidebar on mobile after navigation
                      if (window.innerWidth < 1024) {
                        onToggle()
                      }
                    }}
                    role="menuitem"
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {/* Background gradient on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

                    {/* Active indicator */}
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full" />
                    )}

                    <div className={cn(
                      'relative flex items-center justify-center w-10 h-10 rounded-xl mr-4 transition-all duration-300 shadow-sm',
                      isActive
                        ? 'bg-primary text-primary-foreground shadow-primary/25'
                        : 'bg-muted text-muted-foreground group-hover:bg-accent group-hover:text-accent-foreground'
                    )} aria-hidden="true">
                      <item.icon className="h-5 w-5" />
                    </div>

                    <div className="flex-1 min-w-0 relative">
                      <div className="flex items-center justify-between">
                        <span className={cn(
                          'font-semibold truncate',
                          isActive ? 'text-primary' : 'text-foreground'
                        )}>
                          {item.name}
                        </span>
                        {item.badge && (
                          <span className={cn(
                            'ml-2 px-2 py-0.5 text-xs font-medium rounded-full',
                            item.badge === 'New' && 'bg-success/20 text-success border border-success/30',
                            item.badge === 'Popular' && 'bg-warning/20 text-warning border border-warning/30',
                            item.badge === 'Pro' && 'bg-blue-500/20 text-blue-500 border border-blue-500/30'
                          )}>
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5 truncate">
                        {item.description}
                      </p>
                    </div>

                    {/* Hover arrow */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 ml-2">
                      <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                </div>
              )
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border bg-muted/30">
          <div className="flex items-center justify-between">
            <div className="text-xs text-muted-foreground">
              <div className="font-medium text-foreground">Wayne's AI Suite</div>
              <div>v2.1.0 • 2024</div>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-xs text-muted-foreground font-medium">Online</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent lg:hidden transition-colors duration-200"
    >
      <Menu className="h-6 w-6" />
    </button>
  )
}