import { NextRequest } from 'next/server'
import { POST } from '../route'

// Mock OpenAI
const mockCreate = jest.fn()
jest.mock('openai', () => ({
  default: jest.fn(() => ({
    chat: {
      completions: {
        create: mockCreate
      }
    }
  }))
}))

// Mock Supabase
const mockGetUser = jest.fn()
const mockFrom = jest.fn()

jest.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      getUser: mockGetUser
    },
    from: mockFrom
  }
}))

describe('/api/property/description', () => {
  let mockRequest: NextRequest

  beforeEach(() => {
    jest.clearAllMocks()
    mockRequest = {
      headers: {
        get: jest.fn()
      },
      json: jest.fn()
    } as unknown as NextRequest
  })

  describe('Authentication', () => {
    it('should return 401 when no authorization header', async () => {
      ;(mockRequest.headers.get as jest.Mock).mockReturnValue(null)

      const response = await POST(mockRequest)
      const result = await response.json()

      expect(response.status).toBe(401)
      expect(result.error).toBe('Unauthorized')
    })

    it('should return 401 when invalid token', async () => {
      ;(mockRequest.headers.get as jest.Mock).mockReturnValue('Bearer invalid-token')
      mockGetUser.mockResolvedValue({ data: { user: null }, error: { message: 'Invalid token' } })

      const response = await POST(mockRequest)
      const result = await response.json()

      expect(response.status).toBe(401)
      expect(result.error).toBe('Unauthorized')
    })

    it('should return 401 when no user found', async () => {
      ;(mockRequest.headers.get as jest.Mock).mockReturnValue('Bearer valid-token')
      mockGetUser.mockResolvedValue({ data: { user: null }, error: null })

      const response = await POST(mockRequest)
      const result = await response.json()

      expect(response.status).toBe(401)
      expect(result.error).toBe('Unauthorized')
    })
  })

  describe('Credit Balance Validation', () => {
    beforeEach(() => {
      ;(mockRequest.headers.get as jest.Mock).mockReturnValue('Bearer valid-token')
      mockGetUser.mockResolvedValue({
        data: { user: { id: 'user-123' } },
        error: null
      })
    })

    it('should return 404 when user not found in database', async () => {
      const mockSingle = jest.fn().mockResolvedValue({ data: null, error: { message: 'User not found' } })
      mockFrom.mockReturnValue({
        select: jest.fn().mockReturnThis(),
        eq: jest.fn().mockReturnThis(),
        single: mockSingle,
        update: jest.fn().mockReturnThis(),
        insert: jest.fn()
      })

      ;(mockRequest.json as jest.Mock).mockResolvedValue({
        propertyType: 'House',
        location: 'Sandton',
        price: 2500000
      })

      const response = await POST(mockRequest)
      const result = await response.json()

      expect(response.status).toBe(404)
      expect(result.error).toBe('User not found')
    })

    it('should return 402 when insufficient credits', async () => {
      const mockSingle = jest.fn().mockResolvedValue({
        data: { credit_balance: 5 },
        error: null
      })
      mockFrom.mockReturnValue({
        select: jest.fn().mockReturnThis(),
        eq: jest.fn().mockReturnThis(),
        single: mockSingle,
        update: jest.fn().mockReturnThis(),
        insert: jest.fn()
      })

      ;(mockRequest.json as jest.Mock).mockResolvedValue({
        propertyType: 'House',
        location: 'Sandton',
        price: 2500000
      })

      const response = await POST(mockRequest)
      const result = await response.json()

      expect(response.status).toBe(402)
      expect(result.error).toBe('Insufficient credits')
      expect(result.required).toBe(10)
      expect(result.available).toBe(5)
    })
  })

  describe('Input Validation', () => {
    beforeEach(() => {
      ;(mockRequest.headers.get as jest.Mock).mockReturnValue('Bearer valid-token')
      mockGetUser.mockResolvedValue({
        data: { user: { id: 'user-123' } },
        error: null
      })

      const mockSingle = jest.fn().mockResolvedValue({
        data: { credit_balance: 20 },
        error: null
      })
      mockFrom.mockReturnValue({
        select: jest.fn().mockReturnThis(),
        eq: jest.fn().mockReturnThis(),
        single: mockSingle
      })
    })

    it('should handle missing propertyType gracefully', async () => {
      mockCreate.mockResolvedValue({
        choices: [{
          message: {
            content: 'Beautiful property description with default type...'
          }
        }]
      })

      ;(mockRequest.json as jest.Mock).mockResolvedValue({
        location: 'Sandton',
        price: 2500000
      })

      const response = await POST(mockRequest)
      const result = await response.json()

      expect(response.status).toBe(200)
      expect(result.description).toBe('Beautiful property description with default type...')
    })

    it('should handle missing location gracefully', async () => {
      mockCreate.mockResolvedValue({
        choices: [{
          message: {
            content: 'Beautiful property description with default location...'
          }
        }]
      })

      ;(mockRequest.json as jest.Mock).mockResolvedValue({
        propertyType: 'House',
        price: 2500000
      })

      const response = await POST(mockRequest)
      const result = await response.json()

      expect(response.status).toBe(200)
      expect(result.description).toBe('Beautiful property description with default location...')
    })

    it('should handle missing price gracefully', async () => {
      mockCreate.mockResolvedValue({
        choices: [{
          message: {
            content: 'Beautiful property description with price upon request...'
          }
        }]
      })

      ;(mockRequest.json as jest.Mock).mockResolvedValue({
        propertyType: 'House',
        location: 'Sandton'
      })

      const response = await POST(mockRequest)
      const result = await response.json()

      expect(response.status).toBe(200)
      expect(result.description).toBe('Beautiful property description with price upon request...')
    })
  })

  describe('OpenAI Integration', () => {
    beforeEach(() => {
      ;(mockRequest.headers.get as jest.Mock).mockReturnValue('Bearer valid-token')
      mockGetUser.mockResolvedValue({
        data: { user: { id: 'user-123' } },
        error: null
      })

      const mockSingle = jest.fn().mockResolvedValue({
        data: { credit_balance: 20 },
        error: null
      })
      const mockUpdate = jest.fn().mockResolvedValue({ error: null })
      const mockInsert = jest.fn().mockResolvedValue({ error: null })

      mockFrom.mockImplementation((table: string) => {
        if (table === 'users') {
          return {
            select: jest.fn().mockReturnThis(),
            eq: jest.fn().mockReturnThis(),
            single: mockSingle,
            update: mockUpdate,
            insert: jest.fn()
          }
        } else if (table === 'credits') {
          return {
            select: jest.fn().mockReturnThis(),
            eq: jest.fn().mockReturnThis(),
            single: jest.fn(),
            update: jest.fn().mockReturnThis(),
            insert: mockInsert
          }
        }
        return {
          select: jest.fn().mockReturnThis(),
          eq: jest.fn().mockReturnThis(),
          single: jest.fn(),
          update: jest.fn().mockReturnThis(),
          insert: jest.fn()
        }
      })
    })

    it('should call OpenAI with correct prompt structure', async () => {
      mockCreate.mockResolvedValue({
        choices: [{
          message: {
            content: 'Beautiful property description...'
          }
        }]
      })

      ;(mockRequest.json as jest.Mock).mockResolvedValue({
        propertyType: 'House',
        location: 'Sandton, Johannesburg',
        bedrooms: 3,
        bathrooms: 2,
        squareFeet: 150,
        price: 2500000,
        propertyFeatures: ['Open plan living', 'modern kitchen'],
        amenities: ['Swimming Pool', 'Garden'],
        architecturalStyles: ['Modern', 'Contemporary'],
        neighborhoodSchools: 'Excellent schools nearby',
        neighborhoodTransport: 'Close to highways',
        neighborhoodAmenities: 'Shopping centers and parks',
        targetAudience: ['Families'],
        marketingPreferences: ['Highlight Luxury Features']
      })

      await POST(mockRequest)

      expect(mockCreate).toHaveBeenCalledWith({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a professional real estate copywriter specializing in creating compelling property descriptions.'
          },
          {
            role: 'user',
            content: expect.stringContaining('Generate an SEO-friendly property description for a House in Sandton, Johannesburg')
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      })
    })

    it('should return 500 when OpenAI fails', async () => {
      mockCreate.mockRejectedValue(new Error('OpenAI API error'))

      ;(mockRequest.json as jest.Mock).mockResolvedValue({
        propertyType: 'House',
        location: 'Sandton',
        price: 2500000
      })

      const response = await POST(mockRequest)
      const result = await response.json()

      expect(response.status).toBe(500)
      expect(result.error).toBe('Internal server error')
    })

    it('should return 500 when OpenAI returns empty response', async () => {
      mockCreate.mockResolvedValue({
        choices: [{
          message: {
            content: null
          }
        }]
      })

      ;(mockRequest.json as jest.Mock).mockResolvedValue({
        propertyType: 'House',
        location: 'Sandton',
        price: 2500000
      })

      const response = await POST(mockRequest)
      const result = await response.json()

      expect(response.status).toBe(500)
      expect(result.error).toBe('Failed to generate description')
    })
  })

  describe('Credit Management', () => {
    beforeEach(() => {
      ;(mockRequest.headers.get as jest.Mock).mockReturnValue('Bearer valid-token')
      mockGetUser.mockResolvedValue({
        data: { user: { id: 'user-123' } },
        error: null
      })

      mockCreate.mockResolvedValue({
        choices: [{
          message: {
            content: 'Beautiful property description...'
          }
        }]
      })
    })

    it('should deduct credits from user balance', async () => {
      const mockSingle = jest.fn().mockResolvedValue({
        data: { credit_balance: 20 },
        error: null
      })
      const mockUpdate = jest.fn().mockResolvedValue({ error: null })

      mockFrom.mockImplementation((table: string) => {
        if (table === 'users') {
          return {
            select: jest.fn().mockReturnThis(),
            eq: jest.fn().mockReturnThis(),
            single: mockSingle,
            update: mockUpdate
          }
        } else if (table === 'credits') {
          return {
            insert: jest.fn().mockResolvedValue({ error: null })
          }
        }
        return {}
      })

      ;(mockRequest.json as jest.Mock).mockResolvedValue({
        propertyType: 'House',
        location: 'Sandton',
        price: 2500000
      })

      await POST(mockRequest)

      expect(mockUpdate).toHaveBeenCalledWith({
        credit_balance: 10, // 20 - 10
        updated_at: expect.any(String)
      })
    })

    it('should log credit usage', async () => {
      const mockInsert = jest.fn().mockResolvedValue({ error: null })

      mockFrom.mockImplementation((table: string) => {
        if (table === 'users') {
          return {
            select: jest.fn().mockReturnThis(),
            eq: jest.fn().mockReturnThis(),
            single: jest.fn().mockResolvedValue({ data: { credit_balance: 20 }, error: null }),
            update: jest.fn().mockResolvedValue({ error: null })
          }
        } else if (table === 'credits') {
          return {
            insert: mockInsert
          }
        }
        return {}
      })

      ;(mockRequest.json as jest.Mock).mockResolvedValue({
        propertyType: 'House',
        location: 'Sandton',
        price: 2500000
      })

      await POST(mockRequest)

      expect(mockInsert).toHaveBeenCalledWith({
        user_id: 'user-123',
        amount: -10,
        type: 'usage',
        description: 'AI Property Description Generation'
      })
    })

    it('should return correct response with credits information', async () => {
      mockFrom.mockImplementation((table: string) => {
        if (table === 'users') {
          return {
            select: jest.fn().mockReturnThis(),
            eq: jest.fn().mockReturnThis(),
            single: jest.fn().mockResolvedValue({ data: { credit_balance: 20 }, error: null }),
            update: jest.fn().mockResolvedValue({ error: null })
          }
        } else if (table === 'credits') {
          return {
            insert: jest.fn().mockResolvedValue({ error: null })
          }
        }
        return {}
      })

      ;(mockRequest.json as jest.Mock).mockResolvedValue({
        propertyType: 'House',
        location: 'Sandton',
        price: 2500000
      })

      const response = await POST(mockRequest)
      const result = await response.json()

      expect(response.status).toBe(200)
      expect(result.description).toBe('Beautiful property description...')
      expect(result.creditsUsed).toBe(10)
      expect(result.remainingCredits).toBe(10)
    })
  })

  describe('Error Handling', () => {
    it('should handle database errors during credit update', async () => {
      ;(mockRequest.headers.get as jest.Mock).mockReturnValue('Bearer valid-token')
      mockGetUser.mockResolvedValue({
        data: { user: { id: 'user-123' } },
        error: null
      })

      mockFrom.mockImplementation((table: string) => {
        if (table === 'users') {
          return {
            select: jest.fn().mockReturnThis(),
            eq: jest.fn().mockReturnThis(),
            single: jest.fn().mockResolvedValue({ data: { credit_balance: 20 }, error: null }),
            update: jest.fn().mockResolvedValue({ error: { message: 'Database error' } })
          }
        }
        return {}
      })

      ;(mockRequest.json as jest.Mock).mockResolvedValue({
        propertyType: 'House',
        location: 'Sandton',
        price: 2500000
      })

      const response = await POST(mockRequest)
      const result = await response.json()

      expect(response.status).toBe(500)
      expect(result.error).toBe('Failed to update credits')
    })

    it('should handle unexpected errors', async () => {
      ;(mockRequest.headers.get as jest.Mock).mockReturnValue('Bearer valid-token')
      mockGetUser.mockRejectedValue(new Error('Unexpected error'))

      ;(mockRequest.json as jest.Mock).mockResolvedValue({
        propertyType: 'House',
        location: 'Sandton',
        price: 2500000
      })

      const response = await POST(mockRequest)
      const result = await response.json()

      expect(response.status).toBe(500)
      expect(result.error).toBe('Internal server error')
      expect(result.message).toBe('Unexpected error')
    })
  })
})