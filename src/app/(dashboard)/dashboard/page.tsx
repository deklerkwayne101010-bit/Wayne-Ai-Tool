'use client'

import { CreditBalanceCard } from '@/components/CreditBalanceCard'
import { RecentActivities } from '@/components/RecentActivities'
import { QuickActions } from '@/components/QuickActions'

interface Activity {
  id: string
  type: 'description' | 'photo' | 'crm' | 'credit'
  title: string
  description: string
  timestamp: Date
  credits?: number
}

export default function DashboardPage() {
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

  return (
    <div className="max-w-7xl mx-auto">
      {/* Welcome Section */}
      <div className="mb-10">
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">
                Welcome back! 👋
              </h2>
              <p className="text-lg opacity-90">
                Ready to enhance your real estate marketing with AI-powered tools?
              </p>
            </div>
            <div className="hidden md:block">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <span className="text-4xl">🚀</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Credit Balance and Quick Actions */}
        <div className="lg:col-span-2 space-y-8">
          <CreditBalanceCard
            balance={creditBalance}
            usedThisMonth={creditsUsedThisMonth}
          />
          <QuickActions />
        </div>

        {/* Right Column - Recent Activities */}
        <div className="lg:col-span-1">
          <RecentActivities activities={recentActivities} />
        </div>
      </div>
    </div>
  )
}