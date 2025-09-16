import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SignInPage from '../signin/page'
import { AuthProvider } from '@/components/providers/AuthProvider'

// Mock Next.js router
const mockPush = jest.fn()
const mockSearchParams = new URLSearchParams()

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
  useSearchParams: () => mockSearchParams,
}))

// Mock AuthProvider
const mockSignIn = jest.fn()
const mockSignInWithOAuth = jest.fn()

jest.mock('@/components/providers/AuthProvider', () => ({
  useAuth: () => ({
    signIn: mockSignIn,
    signInWithOAuth: mockSignInWithOAuth,
    loading: false,
  }),
  AuthProvider: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}))

describe('SignInPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockPush.mockClear()
  })

  describe('Rendering', () => {
    it('should render sign in form with all required fields', () => {
      render(<SignInPage />)

      expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
      expect(screen.getByText(/sign in to your account/i)).toBeInTheDocument()
    })

    it('should render OAuth buttons', () => {
      render(<SignInPage />)

      expect(screen.getByText(/google/i)).toBeInTheDocument()
      expect(screen.getByText(/github/i)).toBeInTheDocument()
    })

    it('should render forgot password link', () => {
      render(<SignInPage />)

      expect(screen.getByText(/forgot your password/i)).toBeInTheDocument()
    })

    it('should render sign up link', () => {
      render(<SignInPage />)

      expect(screen.getByText(/don't have an account/i)).toBeInTheDocument()
      expect(screen.getByText(/sign up/i)).toBeInTheDocument()
    })
  })

  describe('Form validation', () => {
    it('should require email and password fields', async () => {
      const user = userEvent.setup()
      render(<SignInPage />)

      const submitButton = screen.getByRole('button', { name: /sign in/i })

      await user.click(submitButton)

      // HTML5 validation should prevent form submission
      expect(mockSignIn).not.toHaveBeenCalled()
    })

    it('should show error message when sign in fails', async () => {
      const user = userEvent.setup()
      mockSignIn.mockResolvedValue({ error: { message: 'Invalid credentials' } })

      render(<SignInPage />)

      const emailInput = screen.getByLabelText(/email address/i)
      const passwordInput = screen.getByLabelText(/password/i)
      const submitButton = screen.getByRole('button', { name: /sign in/i })

      await user.type(emailInput, 'test@example.com')
      await user.type(passwordInput, 'password123')
      await user.click(submitButton)

      await waitFor(() => {
        expect(screen.getByText('Invalid credentials')).toBeInTheDocument()
      })
    })

    it('should redirect on successful sign in', async () => {
      const user = userEvent.setup()
      mockSignIn.mockResolvedValue({ error: null })

      render(<SignInPage />)

      const emailInput = screen.getByLabelText(/email address/i)
      const passwordInput = screen.getByLabelText(/password/i)
      const submitButton = screen.getByRole('button', { name: /sign in/i })

      await user.type(emailInput, 'test@example.com')
      await user.type(passwordInput, 'password123')
      await user.click(submitButton)

      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith('/dashboard')
      })
    })

    it('should redirect to custom redirect URL', async () => {
      const user = userEvent.setup()
      mockSignIn.mockResolvedValue({ error: null })

      // Mock search params with redirectTo
      const mockSearchParamsWithRedirect = new URLSearchParams('redirectTo=/custom-path')
      jest.mocked(require('next/navigation').useSearchParams).mockReturnValue(mockSearchParamsWithRedirect)

      render(<SignInPage />)

      const emailInput = screen.getByLabelText(/email address/i)
      const passwordInput = screen.getByLabelText(/password/i)
      const submitButton = screen.getByRole('button', { name: /sign in/i })

      await user.type(emailInput, 'test@example.com')
      await user.type(passwordInput, 'password123')
      await user.click(submitButton)

      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith('/custom-path')
      })
    })
  })

  describe('OAuth sign in', () => {
    it('should call signInWithOAuth for Google', async () => {
      const user = userEvent.setup()
      mockSignInWithOAuth.mockResolvedValue({ error: null })

      render(<SignInPage />)

      const googleButton = screen.getByText(/google/i).closest('button')
      expect(googleButton).toBeInTheDocument()

      await user.click(googleButton!)

      await waitFor(() => {
        expect(mockSignInWithOAuth).toHaveBeenCalledWith('google')
      })
    })

    it('should call signInWithOAuth for GitHub', async () => {
      const user = userEvent.setup()
      mockSignInWithOAuth.mockResolvedValue({ error: null })

      render(<SignInPage />)

      const githubButton = screen.getByText(/github/i).closest('button')
      expect(githubButton).toBeInTheDocument()

      await user.click(githubButton!)

      await waitFor(() => {
        expect(mockSignInWithOAuth).toHaveBeenCalledWith('github')
      })
    })

    it('should show error message when OAuth fails', async () => {
      const user = userEvent.setup()
      mockSignInWithOAuth.mockResolvedValue({ error: { message: 'OAuth failed' } })

      render(<SignInPage />)

      const googleButton = screen.getByText(/google/i).closest('button')
      await user.click(googleButton!)

      await waitFor(() => {
        expect(screen.getByText('OAuth failed')).toBeInTheDocument()
      })
    })
  })

  describe('Loading states', () => {
    it('should show loading state during sign in', async () => {
      const user = userEvent.setup()
      mockSignIn.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve({ error: null }), 100)))

      render(<SignInPage />)

      const emailInput = screen.getByLabelText(/email address/i)
      const passwordInput = screen.getByLabelText(/password/i)
      const submitButton = screen.getByRole('button', { name: /sign in/i })

      await user.type(emailInput, 'test@example.com')
      await user.type(passwordInput, 'password123')
      await user.click(submitButton)

      expect(screen.getByText(/signing in/i)).toBeInTheDocument()
    })

    it('should disable buttons during OAuth sign in', async () => {
      const user = userEvent.setup()
      mockSignInWithOAuth.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve({ error: null }), 100)))

      render(<SignInPage />)

      const googleButton = screen.getByText(/google/i).closest('button')
      const submitButton = screen.getByRole('button', { name: /sign in/i })

      await user.click(googleButton!)

      expect(googleButton).toBeDisabled()
      expect(submitButton).toBeDisabled()
    })
  })

  describe('Accessibility', () => {
    it('should have proper form labels', () => {
      render(<SignInPage />)

      const emailInput = screen.getByLabelText(/email address/i)
      const passwordInput = screen.getByLabelText(/password/i)

      expect(emailInput).toHaveAttribute('type', 'email')
      expect(passwordInput).toHaveAttribute('type', 'password')
    })

    it('should have proper ARIA attributes', () => {
      render(<SignInPage />)

      const emailInput = screen.getByLabelText(/email address/i)
      const passwordInput = screen.getByLabelText(/password/i)

      expect(emailInput).toHaveAttribute('autoComplete', 'email')
      expect(passwordInput).toHaveAttribute('autoComplete', 'current-password')
    })
  })
})