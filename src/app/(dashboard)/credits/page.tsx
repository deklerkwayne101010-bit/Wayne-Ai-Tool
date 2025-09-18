'use client'

import { Button } from '@/components/Button'

interface CreditPackage {
  id: string
  name: string
  credits: number
  price: number
  popular?: boolean
  features: string[]
}

export default function CreditsPage() {

  const creditPackages: CreditPackage[] = [
    {
      id: '100',
      name: '100 Credits',
      credits: 100,
      price: 50,
      features: [
        '100 AI Credits',
        'Photo enhancement (5 photos)',
        'Property descriptions (10 descriptions)',
        'Virtual staging (4 rooms)',
        'Email support'
      ]
    },
    {
      id: '500',
      name: '500 Credits',
      credits: 500,
      price: 225,
      popular: true,
      features: [
        '500 AI Credits',
        'Photo enhancement (25 photos)',
        'Property descriptions (50 descriptions)',
        'Virtual staging (20 rooms)',
        'Priority email support',
        'Usage analytics'
      ]
    },
    {
      id: '1000',
      name: '1000 Credits',
      credits: 1000,
      price: 400,
      features: [
        '1000 AI Credits',
        'Photo enhancement (50 photos)',
        'Property descriptions (100 descriptions)',
        'Virtual staging (40 rooms)',
        'Bulk processing',
        'API access'
      ]
    },
    {
      id: '2000',
      name: '2000 Credits',
      credits: 2000,
      price: 750,
      features: [
        '2000 AI Credits',
        'Photo enhancement (100 photos)',
        'Property descriptions (200 descriptions)',
        'Virtual staging (80 rooms)',
        'Advanced bulk processing',
        'Full API access',
        'Custom integrations'
      ]
    }
  ]

  const subscriptionPackages: CreditPackage[] = [
    {
      id: 'professional',
      name: 'Professional Monthly',
      credits: 500,
      price: 299,
      features: [
        '500 credits/month',
        'All features included',
        'Priority processing',
        'Basic support',
        'Monthly billing'
      ]
    },
    {
      id: 'business',
      name: 'Business Monthly',
      credits: 1000,
      price: 599,
      popular: true,
      features: [
        '1000 credits/month',
        'All features + advanced tools',
        'Bulk processing',
        'Priority support',
        'Usage analytics',
        'Monthly billing'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise Monthly',
      credits: 2000,
      price: 999,
      features: [
        '2000 credits/month',
        'All features + API access',
        'White-label options',
        'Dedicated support + training',
        'Custom integrations',
        'Monthly billing'
      ]
    }
  ]

  const handlePurchase = async (packageId: string) => {
    try {
      // Check if it's a subscription or credit package
      const isSubscription = ['professional', 'business', 'enterprise'].includes(packageId)

      const requestBody = isSubscription
        ? { subscriptionType: packageId }
        : { credits: parseInt(packageId), amount: creditPackages.find(p => p.id === packageId)?.price }

      const response = await fetch('/api/credits/purchase', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      })

      const data = await response.json()

      if (response.ok) {
        alert(`Purchase successful! ${data.message}`)
        // Refresh the page to update balance
        window.location.reload()
      } else {
        alert(`Purchase failed: ${data.error}`)
      }
    } catch (error) {
      alert('Purchase failed. Please try again.')
      console.error('Purchase error:', error)
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Credits & Billing
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your AI credits and upgrade your plan
        </p>
      </div>

      {/* Current Balance */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 text-white mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Current Balance</h2>
            <div className="text-4xl font-bold">1,250</div>
            <p className="text-blue-100 mt-1">AI Credits Available</p>
          </div>
          <div className="hidden md:block">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Usage Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Used This Month</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">350</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Credits/Month</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">150</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Loyalty Bonus</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">25</p>
            </div>
          </div>
        </div>
      </div>

      {/* Credit Packages */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Purchase Credits
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {creditPackages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border-2 transition-all duration-200 ${
                pkg.popular
                  ? 'border-blue-500 shadow-blue-100 dark:shadow-blue-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {pkg.name}
                </h3>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  R{pkg.price}
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  {pkg.credits} credits
                </p>
              </div>

              <ul className="space-y-3 mb-6">
                {pkg.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                onClick={() => handlePurchase(pkg.id)}
                className={`w-full ${pkg.popular ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
                variant={pkg.popular ? 'primary' : 'outline'}
              >
                Purchase Now
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription Packages */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Monthly Subscriptions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {subscriptionPackages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border-2 transition-all duration-200 ${
                pkg.popular
                  ? 'border-blue-500 shadow-blue-100 dark:shadow-blue-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {pkg.name}
                </h3>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  R{pkg.price}
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  {pkg.credits} credits/month
                </p>
              </div>

              <ul className="space-y-3 mb-6">
                {pkg.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                onClick={() => handlePurchase(pkg.id)}
                className={`w-full ${pkg.popular ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
                variant={pkg.popular ? 'primary' : 'outline'}
              >
                Subscribe Now
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Transaction History */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Transaction History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Credits
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  Dec 15, 2024
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  Professional Plan Purchase
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 dark:text-green-400">
                  +500
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  $39.99
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  Dec 10, 2024
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  Photo Enhancement
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 dark:text-red-400">
                  -120
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  -
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  Dec 8, 2024
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  Property Description Generation
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 dark:text-red-400">
                  -5
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  -
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}