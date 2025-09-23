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
  BarChart3,
  Layout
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
    name: 'Templates',
    href: '/templates',
    icon: Layout,
    description: 'Browse & customize templates',
    badge: 'Popular',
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
          className="fixed inset-0 z-40 bg-black/20 lg:hidden"
          onClick={onToggle}
          role="presentation"
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-80 sm:w-80 shadow-lg transform transition-all duration-300 ease-in-out lg:relative lg:translate-x-0 lg:shadow-none sidebar-mobile',
          'bg-white border-r border-gray-200',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
        style={{
          background: 'hsl(var(--background))',
          borderRight: '1px solid hsl(var(--border))',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)'
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between h-16 sm:h-20 px-4 sm:px-6 border-b border-gray-200 mobile-nav-safe"
              style={{
                background: 'hsl(var(--background))',
                borderBottom: '1px solid hsl(var(--border))'
              }}>
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="relative">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-primary to-primary/80 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-sm"
                    style={{
                      background: 'var(--gradient-primary)',
                      boxShadow: 'var(--shadow-sm)'
                    }}>
                <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-green-500 rounded-full border-2"
                    style={{
                      background: 'hsl(var(--success))',
                      border: '2px solid hsl(var(--background))'
                    }}></div>
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold leading-tight font-display text-gray-900">
                Wayne's AI
              </h2>
              <p className="text-xs font-medium hidden sm:block text-gray-600">
                Real Estate Suite
              </p>
            </div>
          </div>
          <button
            onClick={onToggle}
            className="p-2 rounded-lg lg:hidden transition-all duration-200 hover:scale-105 touch-target text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 mt-4 sm:mt-6 px-3 sm:px-4 pb-4 overflow-y-auto mobile-nav-safe" role="navigation" aria-label="Main navigation">
          <div className="space-y-1 sm:space-y-2">
            {navigationItems.map((item, index) => {
              const isActive = pathname === item.href
              return (
                <div key={item.name} className="animate-fade-in-up" style={{ animationDelay: `${index * 50}ms` }}>
                  <Link
                    href={item.href}
                    className={cn(
                      'group relative flex items-center px-3 sm:px-4 py-3 sm:py-4 text-sm font-medium rounded-lg transition-all duration-200 overflow-hidden',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
                      'hover:bg-gray-50 touch-target',
                      isActive
                        ? 'bg-primary/10 text-primary shadow-sm'
                        : 'text-gray-700 hover:text-gray-900'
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
                    {/* Active indicator */}
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 sm:h-8 bg-primary rounded-r-full" />
                    )}

                    <div className={cn(
                      "relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-lg mr-3 sm:mr-4 transition-all duration-200",
                      isActive
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                    )}
                    aria-hidden="true">
                      <item.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>

                    <div className="flex-1 min-w-0 relative">
                      <div className="flex items-center justify-between">
                        <span className={cn(
                          "font-semibold truncate text-sm sm:text-base",
                          isActive ? 'text-primary' : 'text-gray-900'
                        )}>
                          {item.name}
                        </span>
                        {item.badge && (
                          <span className={cn(
                            "ml-2 px-1.5 sm:px-2 py-0.5 text-xs font-medium rounded-full",
                            item.badge === 'New'
                              ? 'bg-green-100 text-green-700'
                              : item.badge === 'Popular'
                              ? 'bg-orange-100 text-orange-700'
                              : 'bg-blue-100 text-blue-700'
                          )}>
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs mt-0.5 truncate hidden sm:block text-gray-500">
                        {item.description}
                      </p>
                    </div>

                    {/* Hover arrow */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 ml-2 hidden sm:block">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
        <div className="p-3 sm:p-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-xs">
              <div className="font-medium text-gray-900">
                Wayne's AI Suite
              </div>
              <div className="hidden sm:block text-gray-500">
                v2.1.0 • 2024
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-xs font-medium text-gray-600">
                Online
              </span>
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
      className="p-2 rounded-lg text-white hover:text-white hover:bg-white/10 lg:hidden transition-colors duration-200"
    >
      <Menu className="h-6 w-6" />
    </button>
  )
}