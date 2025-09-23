import Link from 'next/link'
import { FileText, Image, Users, Plus, ArrowRight, Layout } from 'lucide-react'
import { Button } from './Button'

interface QuickAction {
  id: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  href: string
  color: string
  bgColor: string
  credits?: number
}

const quickActions: QuickAction[] = [
  {
    id: 'generate-description',
    title: 'Generate Description',
    description: 'Create compelling property descriptions with AI',
    icon: FileText,
    href: '/property/description',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20',
    credits: 10,
  },
  {
    id: 'enhance-photos',
    title: 'Enhance Photos',
    description: 'Improve property photos using AI technology',
    icon: Image,
    href: '/photos/enhance',
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20',
    credits: 20,
  },
  {
    id: 'manage-crm',
    title: 'CRM Dashboard',
    description: 'Manage leads and client relationships',
    icon: Users,
    href: '/crm',
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20',
  },
  {
    id: 'browse-templates',
    title: 'Browse Templates',
    description: 'Explore professional design templates',
    icon: Layout,
    href: '/templates',
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20',
  },
  {
    id: 'add-credits',
    title: 'Add Credits',
    description: 'Purchase more credits for AI services',
    icon: Plus,
    href: '/credits',
    color: 'text-orange-600 dark:text-orange-400',
    bgColor: 'bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20',
  },
]

export function QuickActions() {
  return (
    <div className="relative bg-gradient-to-br from-white via-gray-50/50 to-slate-50/30 dark:from-gray-800 dark:via-gray-800 dark:to-gray-700 rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-6 overflow-hidden group hover:shadow-2xl transition-all duration-300">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-indigo-400/5 to-purple-500/5 rounded-full -translate-y-20 -translate-x-20"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-pink-400/5 to-orange-500/5 rounded-full translate-y-16 translate-x-16"></div>

      <div className="relative flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
            Quick Actions
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Access your most used features
          </p>
        </div>
        <div className="p-2 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg">
          <ArrowRight className="h-5 w-5 text-gray-600 dark:text-gray-300" />
        </div>
      </div>

      <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quickActions.map((action) => (
          <Link key={action.id} href={action.href}>
            <div className="group relative p-5 rounded-xl border border-gray-200/60 dark:border-gray-600/60 hover:border-gray-300 dark:hover:border-gray-500 transition-all duration-300 cursor-pointer bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm hover:bg-white dark:hover:bg-gray-800 hover:shadow-lg hover:scale-[1.02] hover:-translate-y-1">
              {/* Card background gradient */}
              <div className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${action.bgColor.replace('bg-gradient-to-br', 'bg-gradient-to-br from-current to-current')}`}></div>

              <div className="relative flex items-start space-x-4">
                <div className={`relative p-3 rounded-xl ${action.bgColor} group-hover:scale-110 transition-all duration-300 shadow-sm`}>
                  <action.icon className={`h-6 w-6 ${action.color}`} />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-current rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-base font-semibold text-gray-900 dark:text-white group-hover:text-gray-800 dark:group-hover:text-gray-100 transition-colors mb-1">
                    {action.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {action.description}
                  </p>
                  {action.credits && (
                    <div className="flex items-center mt-3">
                      <div className="flex items-center px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full">
                        <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
                          {action.credits} credits
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Hover indicator */}
              <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-6 h-6 bg-current rounded-full flex items-center justify-center">
                  <ArrowRight className="h-3 w-3 text-white" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="relative mt-6 pt-5 border-t border-gray-200/60 dark:border-gray-700/60">
        <Link href="/dashboard">
          <Button variant="outline" className="w-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-gray-300 dark:border-gray-600 hover:bg-white dark:hover:bg-gray-800 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-200">
            <span className="font-medium">View All Features</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  )
}