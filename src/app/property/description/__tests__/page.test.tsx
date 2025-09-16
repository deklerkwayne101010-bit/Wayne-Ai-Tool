import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import PropertyDescriptionPage from '../../../(dashboard)/property/description/page'

// Mock Next.js router
const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}))

// Mock Supabase
const mockGetSession = jest.fn()
const mockSupabase = {
  auth: {
    getSession: mockGetSession
  }
}

jest.mock('@/lib/supabase', () => ({
  supabase: mockSupabase
}))

// Mock fetch
const mockFetch = jest.fn()
global.fetch = mockFetch

// Mock clipboard API
Object.assign(navigator, {
  clipboard: {
    writeText: jest.fn()
  }
})

describe('PropertyDescriptionPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockGetSession.mockResolvedValue({ data: { session: { access_token: 'test-token' } } })
  })

  describe('Initial Rendering', () => {
    it('renders the page title and description', () => {
      render(<PropertyDescriptionPage />)

      expect(screen.getByText('AI Property Description Generator')).toBeInTheDocument()
      expect(screen.getByText(/Generate SEO-friendly property descriptions using AI/)).toBeInTheDocument()
      expect(screen.getByText('Property Details')).toBeInTheDocument()
      expect(screen.getByText('Generated Description')).toBeInTheDocument()
    })

    it('renders all form fields', () => {
      render(<PropertyDescriptionPage />)

      expect(screen.getByLabelText(/Property Type/)).toBeInTheDocument()
      expect(screen.getByLabelText(/Location/)).toBeInTheDocument()
      expect(screen.getByLabelText(/^Price/)).toBeInTheDocument()
      expect(screen.getByLabelText(/Bedrooms/)).toBeInTheDocument()
      expect(screen.getByLabelText(/Bathrooms/)).toBeInTheDocument()
      expect(screen.getByLabelText(/Size/)).toBeInTheDocument()
      expect(screen.getByLabelText(/Key Features/)).toBeInTheDocument()
    })

    it('renders property type options', () => {
      render(<PropertyDescriptionPage />)

      const select = screen.getByLabelText(/Property Type/)
      expect(select).toBeInTheDocument()

      // Check that options are rendered (the select will have options)
      expect(select.tagName).toBe('SELECT')
    })

    it('renders amenity checkboxes', () => {
      render(<PropertyDescriptionPage />)

      expect(screen.getByText('Amenities')).toBeInTheDocument()
      expect(screen.getByText('Swimming Pool')).toBeInTheDocument()
      expect(screen.getByText('Garden')).toBeInTheDocument()
      expect(screen.getByText('Security')).toBeInTheDocument()
    })

    it('renders style checkboxes', () => {
      render(<PropertyDescriptionPage />)

      expect(screen.getByText('Architectural Style')).toBeInTheDocument()
      expect(screen.getByText('Modern')).toBeInTheDocument()
      expect(screen.getByText('Contemporary')).toBeInTheDocument()
      expect(screen.getByText('Traditional')).toBeInTheDocument()
    })
  })

  describe('Form Interactions', () => {
    it('allows user to fill in property details', async () => {
      const user = userEvent.setup()
      render(<PropertyDescriptionPage />)

      const locationInput = screen.getByLabelText(/Location/)
      const priceInput = screen.getByLabelText(/^Price/)
      const bedroomsInput = screen.getByLabelText(/Bedrooms/)
      const featuresTextarea = screen.getByLabelText(/Key Features/)

      await user.type(locationInput, 'Sandton, Johannesburg')
      await user.type(priceInput, '2500000')
      await user.type(bedroomsInput, '3')
      await user.type(featuresTextarea, 'Open plan living, modern kitchen')

      expect(locationInput).toHaveValue('Sandton, Johannesburg')
      expect(priceInput).toHaveValue('2500000')
      expect(bedroomsInput).toHaveValue('3')
      expect(featuresTextarea).toHaveValue('Open plan living, modern kitchen')
    })

    it('allows user to select property type', async () => {
      const user = userEvent.setup()
      render(<PropertyDescriptionPage />)

      const propertyTypeSelect = screen.getByLabelText(/Property Type/)
      await user.selectOptions(propertyTypeSelect, 'House')

      expect(propertyTypeSelect).toHaveValue('House')
    })

    it('allows user to toggle amenities', async () => {
      const user = userEvent.setup()
      render(<PropertyDescriptionPage />)

      const poolCheckbox = screen.getByLabelText('Swimming Pool')
      const gardenCheckbox = screen.getByLabelText('Garden')

      expect(poolCheckbox).not.toBeChecked()
      expect(gardenCheckbox).not.toBeChecked()

      await user.click(poolCheckbox)
      await user.click(gardenCheckbox)

      expect(poolCheckbox).toBeChecked()
      expect(gardenCheckbox).toBeChecked()

      await user.click(poolCheckbox)
      expect(poolCheckbox).not.toBeChecked()
    })

    it('allows user to toggle styles', async () => {
      const user = userEvent.setup()
      render(<PropertyDescriptionPage />)

      const modernCheckbox = screen.getByLabelText('Modern')
      const contemporaryCheckbox = screen.getByLabelText('Contemporary')

      await user.click(modernCheckbox)
      await user.click(contemporaryCheckbox)

      expect(modernCheckbox).toBeChecked()
      expect(contemporaryCheckbox).toBeChecked()
    })
  })

  describe('Form Validation', () => {
    it('shows error when required fields are missing', async () => {
      const user = userEvent.setup()
      render(<PropertyDescriptionPage />)

      const generateButton = screen.getByRole('button', { name: /generate description/i })
      await user.click(generateButton)

      expect(screen.getByText('Please fill in all required fields: Property Type, Location, and Price')).toBeInTheDocument()
    })

    it('shows error when user is not authenticated', async () => {
      const user = userEvent.setup()
      mockGetSession.mockResolvedValue({ data: { session: null } })

      render(<PropertyDescriptionPage />)

      const locationInput = screen.getByLabelText(/Location/)
      const priceInput = screen.getByLabelText(/^Price/)
      const propertyTypeSelect = screen.getByLabelText(/Property Type/)
      const generateButton = screen.getByRole('button', { name: /generate description/i })

      await user.selectOptions(propertyTypeSelect, 'House')
      await user.type(locationInput, 'Sandton')
      await user.type(priceInput, '2500000')
      await user.click(generateButton)

      expect(screen.getByText('Please log in to use this feature')).toBeInTheDocument()
    })
  })

  describe('API Integration', () => {
    beforeEach(() => {
      mockGetSession.mockResolvedValue({ data: { session: { access_token: 'test-token' } } })
    })

    it('calls API with correct data when form is submitted', async () => {
      const user = userEvent.setup()
      mockFetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({
          description: 'Beautiful property description',
          creditsUsed: 10,
          remainingCredits: 90
        })
      })

      render(<PropertyDescriptionPage />)

      const propertyTypeSelect = screen.getByLabelText(/Property Type/)
      const locationInput = screen.getByLabelText(/Location/)
      const priceInput = screen.getByLabelText(/^Price/)
      const bedroomsInput = screen.getByLabelText(/Bedrooms/)
      const generateButton = screen.getByRole('button', { name: /generate description/i })

      await user.selectOptions(propertyTypeSelect, 'House')
      await user.type(locationInput, 'Sandton, Johannesburg')
      await user.type(priceInput, '2,500,000')
      await user.type(bedroomsInput, '3')
      await user.click(generateButton)

      await waitFor(() => {
        expect(mockFetch).toHaveBeenCalledWith('/api/property/description', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer test-token'
          },
          body: JSON.stringify({
            propertyType: 'House',
            location: 'Sandton, Johannesburg',
            bedrooms: '3',
            bathrooms: '',
            size: '',
            price: 2500000,
            features: '',
            amenities: [],
            style: []
          })
        })
      })
    })

    it('displays generated description on success', async () => {
      const user = userEvent.setup()
      mockFetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({
          description: 'This is a beautiful modern house in Sandton...',
          creditsUsed: 10,
          remainingCredits: 90
        })
      })

      render(<PropertyDescriptionPage />)

      const propertyTypeSelect = screen.getByLabelText(/Property Type/)
      const locationInput = screen.getByLabelText(/Location/)
      const priceInput = screen.getByLabelText(/^Price/)
      const generateButton = screen.getByRole('button', { name: /generate description/i })

      await user.selectOptions(propertyTypeSelect, 'House')
      await user.type(locationInput, 'Sandton')
      await user.type(priceInput, '2500000')
      await user.click(generateButton)

      await waitFor(() => {
        expect(screen.getByText('This is a beautiful modern house in Sandton...')).toBeInTheDocument()
        expect(screen.getByText('10 credits used • 90 credits remaining')).toBeInTheDocument()
        expect(screen.getByText('Description generated successfully!')).toBeInTheDocument()
      })
    })

    it('shows error message when API returns insufficient credits', async () => {
      const user = userEvent.setup()
      mockFetch.mockResolvedValue({
        ok: false,
        status: 402,
        json: () => Promise.resolve({
          error: 'Insufficient credits',
          required: 10,
          available: 5
        })
      })

      render(<PropertyDescriptionPage />)

      const propertyTypeSelect = screen.getByLabelText(/Property Type/)
      const locationInput = screen.getByLabelText(/Location/)
      const priceInput = screen.getByLabelText(/^Price/)
      const generateButton = screen.getByRole('button', { name: /generate description/i })

      await user.selectOptions(propertyTypeSelect, 'House')
      await user.type(locationInput, 'Sandton')
      await user.type(priceInput, '2500000')
      await user.click(generateButton)

      await waitFor(() => {
        expect(screen.getByText('Insufficient credits. Required: 10, Available: 5')).toBeInTheDocument()
      })
    })

    it('shows generic error message when API fails', async () => {
      const user = userEvent.setup()
      mockFetch.mockResolvedValue({
        ok: false,
        json: () => Promise.resolve({
          error: 'Internal server error'
        })
      })

      render(<PropertyDescriptionPage />)

      const propertyTypeSelect = screen.getByLabelText(/Property Type/)
      const locationInput = screen.getByLabelText(/Location/)
      const priceInput = screen.getByLabelText(/^Price/)
      const generateButton = screen.getByRole('button', { name: /generate description/i })

      await user.selectOptions(propertyTypeSelect, 'House')
      await user.type(locationInput, 'Sandton')
      await user.type(priceInput, '2500000')
      await user.click(generateButton)

      await waitFor(() => {
        expect(screen.getByText('Internal server error')).toBeInTheDocument()
      })
    })

    it('shows network error message when fetch fails', async () => {
      const user = userEvent.setup()
      mockFetch.mockRejectedValue(new Error('Network error'))

      render(<PropertyDescriptionPage />)

      const propertyTypeSelect = screen.getByLabelText(/Property Type/)
      const locationInput = screen.getByLabelText(/Location/)
      const priceInput = screen.getByLabelText(/^Price/)
      const generateButton = screen.getByRole('button', { name: /generate description/i })

      await user.selectOptions(propertyTypeSelect, 'House')
      await user.type(locationInput, 'Sandton')
      await user.type(priceInput, '2500000')
      await user.click(generateButton)

      await waitFor(() => {
        expect(screen.getByText('An error occurred while generating the description')).toBeInTheDocument()
      })
    })
  })

  describe('Loading States', () => {
    it('shows loading state during API call', async () => {
      const user = userEvent.setup()
      mockFetch.mockImplementation(() => new Promise(resolve =>
        setTimeout(() => resolve({
          ok: true,
          json: () => Promise.resolve({
            description: 'Test description',
            creditsUsed: 10,
            remainingCredits: 90
          })
        }), 100)
      ))

      render(<PropertyDescriptionPage />)

      const propertyTypeSelect = screen.getByLabelText(/Property Type/)
      const locationInput = screen.getByLabelText(/Location/)
      const priceInput = screen.getByLabelText(/^Price/)
      const generateButton = screen.getByRole('button', { name: /generate description/i })

      await user.selectOptions(propertyTypeSelect, 'House')
      await user.type(locationInput, 'Sandton')
      await user.type(priceInput, '2500000')
      await user.click(generateButton)

      expect(screen.getByText('Generating...')).toBeInTheDocument()
      expect(generateButton).toBeDisabled()

      await waitFor(() => {
        expect(screen.queryByText('Generating...')).not.toBeInTheDocument()
      })
    })
  })

  describe('Result Actions', () => {
    beforeEach(async () => {
      mockFetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({
          description: 'Test property description',
          creditsUsed: 10,
          remainingCredits: 90
        })
      })

      const user = userEvent.setup()
      render(<PropertyDescriptionPage />)

      const propertyTypeSelect = screen.getByLabelText(/Property Type/)
      const locationInput = screen.getByLabelText(/Location/)
      const priceInput = screen.getByLabelText(/^Price/)
      const generateButton = screen.getByRole('button', { name: /generate description/i })

      await user.selectOptions(propertyTypeSelect, 'House')
      await user.type(locationInput, 'Sandton')
      await user.type(priceInput, '2500000')
      await user.click(generateButton)

      await waitFor(() => {
        expect(screen.getByText('Test property description')).toBeInTheDocument()
      })
    })

    it('copies description to clipboard', async () => {
      const user = userEvent.setup()
      const copyButton = screen.getByRole('button', { name: /copy/i })

      await user.click(copyButton)

      expect(navigator.clipboard.writeText).toHaveBeenCalledWith('Test property description')
      expect(screen.getByText('Description copied to clipboard!')).toBeInTheDocument()
    })

    it('shows error when clipboard copy fails', async () => {
      const user = userEvent.setup()
      ;(navigator.clipboard.writeText as jest.Mock).mockRejectedValue(new Error('Clipboard error'))

      const copyButton = screen.getByRole('button', { name: /copy/i })
      await user.click(copyButton)

      expect(screen.getByText('Failed to copy to clipboard')).toBeInTheDocument()
    })

    it('shows save success message', async () => {
      const user = userEvent.setup()
      const saveButton = screen.getByRole('button', { name: /save/i })

      await user.click(saveButton)

      expect(screen.getByText('Description saved successfully!')).toBeInTheDocument()
    })
  })

  describe('Empty State', () => {
    it('shows placeholder text when no description is generated', () => {
      render(<PropertyDescriptionPage />)

      expect(screen.getByText('Your generated description will appear here')).toBeInTheDocument()
    })
  })
})