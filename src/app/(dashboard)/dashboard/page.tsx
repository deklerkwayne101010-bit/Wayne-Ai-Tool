'use client'

import { useEffect, useState } from 'react'
import { CreditBalanceCard } from '@/components/CreditBalanceCard'
import { RecentActivities } from '@/components/RecentActivities'
import { QuickActions } from '@/components/QuickActions'
import { TemplatePreview } from '@/components/templates/template-preview'
import { SAMPLE_TEMPLATES } from '@/lib/templates'
import { Sparkles, TrendingUp, Zap, Layout, ArrowRight, Star, Users, Activity } from 'lucide-react'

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
    <div className={`container-desktop-lg mx-auto transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* Welcome Section */}
      <div className="mb-8 lg:mb-12 animate-slide-in-bottom">
        <div className="relative gradient-ocean rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-12 text-white shadow-2xl overflow-hidden group">
          {/* Background Effects */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-white/10 rounded-full -translate-y-32 sm:-translate-y-48 translate-x-32 sm:translate-x-48 animate-float"></div>
            <div className="absolute bottom-0 left-0 w-48 sm:w-72 h-48 sm:h-72 bg-white/10 rounded-full translate-y-24 sm:translate-y-36 -translate-x-24 sm:-translate-x-36 animate-float" style={{ animationDelay: '2s' }}></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 sm:w-80 h-64 sm:h-80 bg-white/5 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
          </div>

          <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-8">
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4 sm:mb-6">
                <div className="p-2 sm:p-3 bg-white/20 backdrop-blur-sm rounded-xl sm:rounded-2xl animate-bounce-gentle">
                  <Sparkles className="w-5 h-5 sm:w-7 sm:h-7" />
                </div>
                <span className="text-xs sm:text-sm font-semibold bg-white/20 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full backdrop-blur-sm">
                  AI-Powered Platform
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 leading-tight font-display">
                Welcome back! <span className="inline-block animate-bounce">👋</span>
              </h1>

              <p className="text-lg sm:text-xl lg:text-2xl opacity-90 leading-relaxed max-w-2xl font-body">
                Ready to enhance your real estate marketing with cutting-edge AI-powered tools?
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mt-6 sm:mt-8">
                <div className="flex items-center gap-2 sm:gap-3 bg-white/15 px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl backdrop-blur-sm hover-lift">
                  <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-sm sm:text-base font-semibold">Performance Analytics</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 bg-white/15 px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl backdrop-blur-sm hover-lift">
                  <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-sm sm:text-base font-semibold">Lightning Fast</span>
                </div>
              </div>
            </div>

            <div className="hidden lg:flex flex-col items-center gap-6">
              <div className="relative">
                <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center shadow-2xl animate-pulse-glow">
                  <span className="text-6xl">🚀</span>
                </div>
                <div className="absolute -top-3 -right-3 w-10 h-10 bg-green-400 rounded-full flex items-center justify-center animate-bounce">
                  <span className="text-white text-lg font-bold">✓</span>
                </div>
              </div>
              <div className="text-center">
                <p className="font-semibold opacity-90">AI Enhancement</p>
                <p className="text-sm opacity-75">Ready to go</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12 animate-slide-in-left">
        <div className="glass-beautiful p-4 sm:p-6 lg:p-8 hover-lift">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs sm:text-sm font-semibold text-muted-foreground mb-1 sm:mb-2">Total Credits</p>
              <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">{creditBalance.toLocaleString()}</p>
            </div>
            <div className="p-2 sm:p-3 lg:p-4 bg-blue-500/20 rounded-xl sm:rounded-2xl ml-4">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-blue-500" />
            </div>
          </div>
        </div>

        <div className="glass-beautiful p-4 sm:p-6 lg:p-8 hover-lift">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs sm:text-sm font-semibold text-muted-foreground mb-1 sm:mb-2">Used This Month</p>
              <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">{creditsUsedThisMonth.toLocaleString()}</p>
            </div>
            <div className="p-2 sm:p-3 lg:p-4 bg-orange-500/20 rounded-xl sm:rounded-2xl ml-4">
              <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-orange-500" />
            </div>
          </div>
        </div>

        <div className="glass-beautiful p-4 sm:p-6 lg:p-8 hover-lift sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs sm:text-sm font-semibold text-muted-foreground mb-1 sm:mb-2">Success Rate</p>
              <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-green-400">98.5%</p>
            </div>
            <div className="p-2 sm:p-3 lg:p-4 bg-green-500/20 rounded-xl sm:rounded-2xl ml-4">
              <Zap className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-green-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Left Column - Credit Balance and Quick Actions */}
        <div className="lg:col-span-2 space-y-6 lg:space-y-8">
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <CreditBalanceCard
              balance={creditBalance}
              usedThisMonth={creditsUsedThisMonth}
            />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <QuickActions />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div className="glass-beautiful p-4 sm:p-6 lg:p-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="p-2 sm:p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl sm:rounded-2xl">
                    <Layout className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground font-display">Featured Templates</h3>
                    <p className="text-sm sm:text-base text-muted-foreground font-body">Professional designs ready to use</p>
                  </div>
                </div>
                <a
                  href="/templates"
                  className="flex items-center gap-2 sm:gap-3 text-primary hover:text-primary/80 transition-colors font-semibold text-sm sm:text-base touch-target"
                >
                  View All
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                {SAMPLE_TEMPLATES.slice(0, 3).map((template) => (
                  <div
                    key={template.id}
                    className="group relative glass-beautiful rounded-xl sm:rounded-2xl overflow-hidden hover-lift"
                  >
                    <div className="aspect-video relative overflow-hidden">
                      <TemplatePreview
                        template={template}
                        width={300}
                        height={169}
                        className="w-full h-full"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex items-center justify-between">
                          <span className="text-xs sm:text-sm bg-green-400 text-white px-2 sm:px-3 py-1 rounded-full font-semibold">
                            Free
                          </span>
                          <a
                            href="/templates"
                            className="text-white hover:text-white/90 text-xs sm:text-sm font-semibold transition-colors touch-target"
                          >
                            Use Template
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 sm:p-6">
                      <h4 className="font-bold text-foreground text-base sm:text-lg mb-2 line-clamp-1 font-display">
                        {template.name}
                      </h4>
                      <p className="text-muted-foreground line-clamp-2 mb-3 sm:mb-4 font-body text-sm sm:text-base">
                        {template.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm bg-primary/20 text-primary px-2 sm:px-3 py-1 rounded-full font-semibold">
                          {template.category.name}
                        </span>
                        <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
                          <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold">{template.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Recent Activities */}
        <div className="lg:col-span-1 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <RecentActivities activities={recentActivities} />
        </div>
      </div>
    </div>
  )
}