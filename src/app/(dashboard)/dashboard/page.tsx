'use client'

import { useEffect, useState } from 'react'
import { CreditBalanceCard } from '@/components/CreditBalanceCard'
import { RecentActivities } from '@/components/RecentActivities'
import { QuickActions } from '@/components/QuickActions'
import { Sparkles, TrendingUp, Zap } from 'lucide-react'

interface Activity {
  id: string
  type: 'description' | 'photo' | 'crm' | 'credit'
  title: string
  description: string
  timestamp: Date
  credits?: number
}

export default function DashboardPage() {
  const [isLoaded, setIsLoaded] = useState(false)

  // Mock data - in a real app, this would come from an API
  const creditBalance = process.env.NODE_ENV === 'development' ? 100 : 1250
  const creditsUsedThisMonth = 350

  const recentActivities: Activity[] = [
    {
      id: '1',
      type: 'photo',
      title: 'Enhanced Property Photos',
      description: 'Successfully enhanced 12 photos for 123 Main Street',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      credits: -120,
    },
    {
      id: '2',
      type: 'description',
      title: 'Generated Description',
      description: 'Created AI description for luxury apartment listing',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
      credits: -5,
    },
    {
      id: '3',
      type: 'credit',
      title: 'Credits Purchased',
      description: 'Added 500 credits to account',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      credits: 500,
    },
    {
      id: '4',
      type: 'crm',
      title: 'Lead Added',
      description: 'New client inquiry for property management',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    },
  ]

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className={`max-w-7xl mx-auto transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* Welcome Section */}
      <div className="mb-12 animate-slide-in-bottom">
        <div className="relative bg-gradient-to-br from-primary via-primary/90 to-primary/80 rounded-3xl p-8 lg:p-10 text-primary-foreground shadow-2xl overflow-hidden group">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full -translate-y-32 translate-x-32 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/20 rounded-full translate-y-24 -translate-x-24 animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>

          <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Sparkles className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                  AI-Powered Platform
                </span>
              </div>

              <h1 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                Welcome back! <span className="inline-block animate-bounce">👋</span>
              </h1>

              <p className="text-xl opacity-90 leading-relaxed max-w-2xl">
                Ready to enhance your real estate marketing with cutting-edge AI-powered tools?
              </p>

              <div className="flex flex-wrap gap-4 mt-6">
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-medium">Performance Analytics</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm">
                  <Zap className="w-4 h-4" />
                  <span className="text-sm font-medium">Lightning Fast</span>
                </div>
              </div>
            </div>

            <div className="hidden lg:flex flex-col items-center gap-4">
              <div className="relative">
                <div className="w-24 h-24 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm shadow-xl animate-pulse-glow">
                  <span className="text-5xl">🚀</span>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-success rounded-full flex items-center justify-center animate-bounce">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-sm font-medium opacity-90">AI Enhancement</p>
                <p className="text-xs opacity-75">Ready to go</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 animate-slide-in-left">
        <div className="bg-card border border-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Total Credits</p>
              <p className="text-3xl font-bold text-foreground">{creditBalance.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <Sparkles className="w-6 h-6 text-blue-500" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Used This Month</p>
              <p className="text-3xl font-bold text-foreground">{creditsUsedThisMonth.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-warning/10 rounded-xl">
              <TrendingUp className="w-6 h-6 text-warning" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Success Rate</p>
              <p className="text-3xl font-bold text-success">98.5%</p>
            </div>
            <div className="p-3 bg-success/10 rounded-xl">
              <Zap className="w-6 h-6 text-success" />
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column - Credit Balance and Quick Actions */}
        <div className="xl:col-span-2 space-y-8">
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <CreditBalanceCard
              balance={creditBalance}
              usedThisMonth={creditsUsedThisMonth}
            />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <QuickActions />
          </div>
        </div>

        {/* Right Column - Recent Activities */}
        <div className="xl:col-span-1 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <RecentActivities activities={recentActivities} />
        </div>
      </div>
    </div>
  )
}