import { Clock, FileText, Image, Users, CreditCard } from 'lucide-react'

interface Activity {
  id: string
  type: 'description' | 'photo' | 'crm' | 'credit'
  title: string
  description: string
  timestamp: Date
  credits?: number
}

interface RecentActivitiesProps {
  activities: Activity[]
}

const activityIcons = {
  description: FileText,
  photo: Image,
  crm: Users,
  credit: CreditCard,
}

const activityColors = {
  description: 'text-blue-600 dark:text-blue-400',
  photo: 'text-green-600 dark:text-green-400',
  crm: 'text-purple-600 dark:text-purple-400',
  credit: 'text-orange-600 dark:text-orange-400',
}

export function RecentActivities({ activities }: RecentActivitiesProps) {
  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))

    if (diffInMinutes < 1) return 'Just now'
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`

    const diffInHours = Math.floor(diffInMinutes / 60)
    if (diffInHours < 24) return `${diffInHours}h ago`

    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays}d ago`
  }

  return (
    <div className="relative bg-gradient-to-br from-white via-slate-50/50 to-gray-50/30 dark:from-gray-800 dark:via-gray-800 dark:to-gray-700 rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-6 overflow-hidden group hover:shadow-2xl transition-all duration-300">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-400/5 to-blue-500/5 rounded-full -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-indigo-400/5 to-purple-500/5 rounded-full translate-y-12 -translate-x-12"></div>

      <div className="relative flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
            Recent Activities
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Your latest actions and updates
          </p>
        </div>
        <div className="p-2 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg">
          <Clock className="h-5 w-5 text-gray-600 dark:text-gray-300" />
        </div>
      </div>

      <div className="relative space-y-4">
        {activities.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-2xl flex items-center justify-center">
              <Clock className="h-8 w-8 text-gray-400 dark:text-gray-500" />
            </div>
            <p className="text-gray-500 dark:text-gray-400 font-medium">No recent activities</p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
              Your activity history will appear here
            </p>
          </div>
        ) : (
          activities.map((activity, index) => {
            const Icon = activityIcons[activity.type]
            const colorClass = activityColors[activity.type]

            return (
              <div key={activity.id} className="group relative flex items-start space-x-4 p-4 rounded-xl bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-gray-200/40 dark:border-gray-600/40 hover:bg-white dark:hover:bg-gray-800 hover:shadow-md hover:scale-[1.02] transition-all duration-200">
                <div className={`relative p-3 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 shadow-sm group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className={`h-5 w-5 ${colorClass}`} />
                  <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white dark:border-gray-800 ${
                    activity.type === 'credit' && activity.credits && activity.credits > 0
                      ? 'bg-green-500'
                      : activity.type === 'credit' && activity.credits && activity.credits < 0
                      ? 'bg-red-500'
                      : 'bg-current opacity-20'
                  }`}></div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-gray-800 dark:group-hover:text-gray-100 transition-colors">
                        {activity.title}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">
                        {activity.description}
                      </p>
                      {activity.credits && (
                        <div className="flex items-center mt-2">
                          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                            activity.credits > 0
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                              : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                          }`}>
                            {activity.credits > 0 ? '+' : ''}{activity.credits} credits
                          </span>
                        </div>
                      )}
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400 ml-3 flex-shrink-0 font-medium">
                      {formatTimeAgo(activity.timestamp)}
                    </span>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>

      {activities.length > 0 && (
        <div className="relative mt-6 pt-5 border-t border-gray-200/60 dark:border-gray-700/60">
          <button className="flex items-center text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold group">
            <span>View all activities</span>
            <svg className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}