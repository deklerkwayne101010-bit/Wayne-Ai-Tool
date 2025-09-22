'use client'

import { useAuth } from '@/components/providers/AuthProvider'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Sidebar } from '@/components/Sidebar'
import { Button } from '@/components/Button'
import { Bell, Search, User } from 'lucide-react'
import { isDemoMode } from '@/lib/demo-mode'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { user, loading, signOut } = useAuth()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    // In demo mode, skip authentication checks
    if (isDemoMode()) {
      return
    }

    if (!loading && !user) {
      router.push('/auth/signin')
    }
  }, [user, loading, router])

  const handleSignOut = async () => {
    await signOut()
  }

  // In demo mode, skip authentication checks entirely
  if (isDemoMode()) {
    // Create a mock user for demo mode
    const mockUser = {
      id: 'demo-user-id',
      email: 'demo@wayne.ai',
      user_metadata: { name: 'Demo User' },
      app_metadata: {},
      aud: 'authenticated',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      role: 'authenticated'
    }

    return (
      <div className="min-h-screen bg-background lg:flex">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

        {/* Main content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top navigation */}
          <header className="bg-card/80 backdrop-blur-xl border-b border-border shadow-sm sticky top-0 z-40">
            <div className="px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent lg:hidden transition-colors duration-200"
                    aria-label="Toggle sidebar"
                  >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </button>

                  {/* Search Bar */}
                  <div className="hidden md:flex items-center max-w-md flex-1">
                    <div className="relative w-full">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <input
                        type="text"
                        placeholder="Search features, properties..."
                        className="input pl-10 pr-4 w-full"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  {/* Notifications */}
                  <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors duration-200 relative">
                    <Bell className="h-5 w-5" />
                    <span className="absolute -top-1 -right-1 h-4 w-4 bg-destructive rounded-full text-xs text-destructive-foreground flex items-center justify-center font-medium">
                      3
                    </span>
                  </button>

                  {/* User Menu */}
                  <div className="hidden sm:flex items-center space-x-3 px-4 py-2 bg-accent/50 rounded-xl border border-border/50">
                    <div className="relative">
                      <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center shadow-sm">
                        <span className="text-primary-foreground font-semibold text-sm">
                          {mockUser.email?.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success rounded-full border-2 border-card"></div>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-foreground leading-tight">
                        {mockUser.email?.split('@')[0]}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Demo Mode
                      </span>
                    </div>
                  </div>

                  <Button
                    onClick={() => window.location.href = '/'}
                    variant="outline"
                    size="sm"
                    className="shadow-sm hover:shadow-md transition-all duration-200"
                  >
                    Exit Demo
                  </Button>
                </div>
              </div>
            </div>
          </header>

          {/* Page content */}
          <main
            id="main-content"
            className="flex-1 px-4 sm:px-6 lg:px-8 py-8 bg-gradient-to-br from-background via-background to-muted/20"
            role="main"
          >
            <div className="animate-fade-in">
              {children}
            </div>
          </main>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary/20 border-t-primary mx-auto"></div>
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary/40 animate-spin mx-auto" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">Loading your dashboard</h3>
            <p className="text-sm text-muted-foreground">Please wait while we prepare your workspace...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background lg:flex">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top navigation */}
        <header className="bg-card/80 backdrop-blur-xl border-b border-border shadow-sm sticky top-0 z-40">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent lg:hidden transition-colors duration-200"
                  aria-label="Toggle sidebar"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>

                {/* Search Bar */}
                <div className="hidden md:flex items-center max-w-md flex-1">
                  <div className="relative w-full">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search features, properties..."
                      className="input pl-10 pr-4 w-full"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                {/* Notifications */}
                <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors duration-200 relative">
                  <Bell className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 h-4 w-4 bg-destructive rounded-full text-xs text-destructive-foreground flex items-center justify-center font-medium">
                    3
                  </span>
                </button>

                {/* User Menu */}
                <div className="hidden sm:flex items-center space-x-3 px-4 py-2 bg-accent/50 rounded-xl border border-border/50">
                  <div className="relative">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center shadow-sm">
                      <span className="text-primary-foreground font-semibold text-sm">
                        {user.email?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success rounded-full border-2 border-card"></div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-foreground leading-tight">
                      {user.email?.split('@')[0]}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Premium User
                    </span>
                  </div>
                </div>

                <Button
                  onClick={handleSignOut}
                  variant="outline"
                  size="sm"
                  className="shadow-sm hover:shadow-md transition-all duration-200"
                >
                  Sign Out
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main
          id="main-content"
          className="flex-1 px-4 sm:px-6 lg:px-8 py-8 bg-gradient-to-br from-background via-background to-muted/20"
          role="main"
        >
          <div className="animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}