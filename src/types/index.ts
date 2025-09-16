export interface Property {
  id: string
  title: string
  description: string
  price: number
  location: string
  bedrooms: number
  bathrooms: number
  squareFeet: number
  images: string[]
  features: string[]
  createdAt: Date
  updatedAt: Date
  // Enhanced fields for AI description generation
  propertyType: string
  yearBuilt?: number
  lotSize?: number
  garageSpaces?: number
  neighborhood: {
    schools: string[]
    transport: string[]
    amenities: string[]
  }
  amenities: string[]
  architecturalStyles: string[]
  targetAudience: string[]
  marketingPreferences: string[]
}

export interface User {
  id: string
  name: string
  email: string
  role: 'agent' | 'admin'
  avatar?: string
  createdAt: Date
}

export interface EnhancementRequest {
  id: string
  propertyId: string
  type: 'photo' | 'description' | 'video'
  status: 'pending' | 'processing' | 'completed' | 'failed'
  inputData: Record<string, unknown>
  outputData?: Record<string, unknown>
  createdAt: Date
  completedAt?: Date
}

export type ApiResponse<T> = {
  success: boolean
  data?: T
  error?: string
  message?: string
}