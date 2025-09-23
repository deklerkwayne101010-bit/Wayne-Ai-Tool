'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/Button'
import { useAuth } from '@/components/providers/AuthProvider'
import { isDemoMode } from '@/lib/demo-mode'
import { Layout, ArrowRight, Camera, Share2 } from 'lucide-react'
import Link from 'next/link'

export default function PhotoEnhancementPage() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [processedImages, setProcessedImages] = useState<string[]>([])
  const [authError, setAuthError] = useState<string | null>(null)
  const { user, session, loading } = useAuth()
  const router = useRouter()

  // Check authentication on component mount
  useEffect(() => {
    if (!loading && !user && !isDemoMode()) {
      setAuthError('You must be logged in to enhance photos. Redirecting to login...')
      setTimeout(() => {
        router.push('/auth/signin?redirectTo=/dashboard/photos/enhance')
      }, 2000)
    }
  }, [user, loading, router])

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setSelectedFiles(files)
  }

  const handleEnhance = async () => {
    if (selectedFiles.length === 0) return

    // Check authentication before proceeding (skip in demo mode)
    if (!isDemoMode() && (!user || !session)) {
      setAuthError('You must be logged in to enhance photos. Please sign in and try again.')
      router.push('/auth/signin?redirectTo=/dashboard/photos/enhance')
      return
    }

    setIsProcessing(true)
    setAuthError(null)
    const processedImages: string[] = []

    try {
      for (const file of selectedFiles) {
        const formData = new FormData()
        formData.append('file', file)
        formData.append('enhancementType', 'enhance') // Default to enhance, could be made configurable
        formData.append('options', JSON.stringify({}))

        const headers: Record<string, string> = {}
        if (!isDemoMode() && session) {
          headers['Authorization'] = `Bearer ${session.access_token}`
        }

        const response = await fetch('/api/photos/enhance', {
          method: 'POST',
          body: formData,
          headers,
        })

        if (!response.ok) {
          const errorData = await response.json()

          // Handle specific authentication errors
          if (response.status === 401) {
            setAuthError('Your session has expired. Please sign in again.')
            router.push('/auth/signin?redirectTo=/dashboard/photos/enhance')
            return
          }

          // Handle insufficient credits
          if (response.status === 402) {
            throw new Error(`Insufficient credits. You need ${errorData.required} credits but only have ${errorData.available}.`)
          }

          throw new Error(errorData.error || 'Failed to enhance image')
        }

        const data = await response.json()
        processedImages.push(data.enhancedImageUrl)
      }

      setProcessedImages(processedImages)
    } catch (error) {
      console.error('Error enhancing photos:', error)
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'
      alert(`Error enhancing photos: ${errorMessage}`)
    } finally {
      setIsProcessing(false)
    }
  }

  // Show loading state
  if (loading) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading...</p>
          </div>
        </div>
      </div>
    )
  }

  // Show authentication error
  if (authError) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Authentication Required
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {authError}
            </p>
            <Button onClick={() => router.push('/auth/signin?redirectTo=/dashboard/photos/enhance')}>
              Sign In
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Photo Enhancement
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Transform your property photos with AI-powered enhancement technology
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Section */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Upload Photos
            </h2>

            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                <div className="space-y-4">
                  <div className="w-16 h-16 mx-auto bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                  <div>
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <span className="text-blue-600 dark:text-blue-400 hover:text-blue-500 font-medium">
                        Click to upload
                      </span>
                      <span className="text-gray-500 dark:text-gray-400"> or drag and drop</span>
                    </label>
                    <input
                      id="file-upload"
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    PNG, JPG, GIF up to 10MB each
                  </p>
                </div>
              </div>

              {selectedFiles.length > 0 && (
                <div className="space-y-2">
                  <h3 className="font-medium text-gray-900 dark:text-white">
                    Selected Files ({selectedFiles.length})
                  </h3>
                  <div className="max-h-32 overflow-y-auto space-y-1">
                    {selectedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 rounded-lg p-2">
                        <span className="text-sm text-gray-700 dark:text-gray-300 truncate">
                          {file.name}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {(file.size / 1024 / 1024).toFixed(1)}MB
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Button
                onClick={handleEnhance}
                disabled={selectedFiles.length === 0 || isProcessing}
                className="w-full"
              >
                {isProcessing ? 'Enhancing Photos...' : 'Enhance Photos'}
              </Button>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Enhanced Photos
            </h2>

            {processedImages.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {processedImages.map((image, index) => (
                  <div key={index} className="relative group">
                    <Image
                      src={image}
                      alt={`Enhanced photo ${index + 1}`}
                      width={400}
                      height={192}
                      className="w-full h-48 object-cover rounded-lg shadow-md"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 rounded-lg flex items-center justify-center">
                      <button className="opacity-0 group-hover:opacity-100 bg-white text-gray-900 px-3 py-1 rounded-lg text-sm font-medium transition-all duration-200">
                        Download
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p>Your enhanced photos will appear here</p>
              </div>
            )}
          </div>
        </div>

        {/* Template Suggestions Section */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
              <Layout className="w-5 h-5 text-blue-600" />
              Template Suggestions
            </h2>

            <div className="space-y-4">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Camera className="w-4 h-4 text-blue-600" />
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        Social Media Bundle
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      Perfect for showcasing your enhanced photos on social platforms
                    </p>
                    <Link
                      href="/templates?category=social-media"
                      className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium text-sm transition-colors"
                    >
                      Browse Templates
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Share2 className="w-4 h-4 text-green-600" />
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        Property Showcase
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      Create stunning property presentations with your enhanced images
                    </p>
                    <Link
                      href="/templates?category=property-showcase"
                      className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 font-medium text-sm transition-colors"
                    >
                      View Templates
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="text-center pt-4 border-t border-gray-200 dark:border-gray-700">
                <Link
                  href="/templates"
                  className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 font-medium transition-colors"
                >
                  <Layout className="w-4 h-4" />
                  Browse All Templates
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}