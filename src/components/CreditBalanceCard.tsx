import { CreditCard, TrendingUp } from 'lucide-react'

interface CreditBalanceCardProps {
  balance: number
  usedThisMonth: number
}

export function CreditBalanceCard({ balance, usedThisMonth }: CreditBalanceCardProps) {
  const remainingPercentage = balance > 0 ? Math.min((balance / (balance + usedThisMonth)) * 100, 100) : 0
  const totalCredits = balance + usedThisMonth

  return (
    <div className="relative bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 dark:from-gray-800 dark:via-gray-800 dark:to-gray-700 rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-6 overflow-hidden group hover:shadow-2xl transition-all duration-300">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-indigo-500/10 rounded-full -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-400/10 to-pink-500/10 rounded-full translate-y-12 -translate-x-12"></div>

      <div className="relative flex items-center justify-between">
        <div className="flex items-center">
          <div className="relative">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg">
              <CreditCard className="h-6 w-6 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white dark:border-gray-800"></div>
          </div>
          <div className="ml-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              Credit Balance
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Available credits for AI services
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
            {balance.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">
            credits remaining
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between text-sm mb-3">
          <span className="text-gray-600 dark:text-gray-400 font-medium">Monthly Usage</span>
          <span className="text-gray-900 dark:text-white font-semibold">
            {usedThisMonth.toLocaleString()} / {totalCredits.toLocaleString()} credits
          </span>
        </div>
        <div className="relative">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 shadow-inner">
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-500 ease-out shadow-sm"
              style={{ width: `${remainingPercentage}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500 dark:text-gray-400">
            <span>Used: {usedThisMonth.toLocaleString()}</span>
            <span>{remainingPercentage.toFixed(1)}% remaining</span>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center text-sm">
          <div className={`flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
            remainingPercentage > 60
              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
              : remainingPercentage > 30
              ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
              : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
          }`}>
            <TrendingUp className="h-3 w-3 mr-1" />
            {remainingPercentage > 60 ? 'Excellent' : remainingPercentage > 30 ? 'Good' : 'Low'}
          </div>
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-400">
          Auto-refill available
        </div>
      </div>
    </div>
  )
}