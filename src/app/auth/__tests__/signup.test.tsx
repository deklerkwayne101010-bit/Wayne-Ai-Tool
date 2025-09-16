import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SignUpPage from '../signup/page'

// Mock Next.js router
const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}))

// Mock AuthProvider
const mockSignUp = jest.fn()
const mockSignInWithOAuth = jest.fn()

jest.mock('@/components/providers/AuthProvider', () => ({
  useAuth: () => ({
    signUp: mockSignUp,
    signInWithOAuth: mockSignInWithOAuth,
    loading: false,
  }),
  AuthProvider: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}))

describe('SignUpPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Form Rendering', () => {
    it('renders sign up form with all required fields', () => {
      render(<SignUpPage />)

      expect(screen.getByText('Create your account')).toBeInTheDocument()
      expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /create account/i })).toBeInTheDocument()
    })

    it('renders OAuth buttons', () => {
      render(<SignUpPage />)

      expect(screen.getByText(/google/i)).toBeInTheDocument()
      expect(screen.getByText(/github/i)).toBeInTheDocument()
    })

    it('renders terms and privacy links', () => {
      render(<SignUpPage />)

      expect(screen.getByText(/terms of service/i)).toBeInTheDocument()
      expect(screen.getByText(/privacy policy/i)).toBeInTheDocument()
    })

    it('renders sign in link', () => {
      render(<SignUpPage />)

      expect(screen.getByText(/already have an account/i)).toBeInTheDocument()
      expect(screen.getByText(/sign in/i)).toBeInTheDocument()
    })
  })

  describe('Form Validation', () => {
    it('requires all fields to be filled', async () => {
      const user = userEvent.setup()
      render(<SignUpPage />)

      const submitButton = screen.getByRole('button', { name: /create account/i })
      await user.click(submitButton)

      expect(mockSignUp).not.toHaveBeenCalled()
    })

    it('validates password length', async () => {
      const user = userEvent.setup()
      render(<SignUpPage />)

      const emailInput = screen.getByLabelText(/email address/i)
      const passwordInput = screen.getByLabelText(/^password$/i)
      const confirmPasswordInput = screen.getByLabelText(/confirm password/i)
      const submitButton = screen.getByRole('button', { name: /create account/i })

      await user.type(emailInput, 'test@example.com')
      await user.type(passwordInput, '123') // Too short
      await user.type(confirmPasswordInput, '123')
      await user.click(submitButton)

      expect(screen.getByText('Password must be at least 6 characters long')).toBeInTheDocument()
      expect(mockSignUp).not.toHaveBeenCalled()
    })

    it('validates password confirmation match', async () => {
      const user = userEvent.setup()
      render(<SignUpPage />)

      const emailInput = screen.getByLabelText(/email address/i)
      const passwordInput = screen.getByLabelText(/^password$/i)
      const confirmPasswordInput = screen.getByLabelText(/confirm password/i)
      const submitButton = screen.getByRole('button', { name: /create account/i })

      await user.type(emailInput, 'test@example.com')
      await user.type(passwordInput, 'password123')
      await user.type(confirmPasswordInput, 'differentpassword')
      await user.click(submitButton)

      expect(screen.getByText('Passwords do not match')).toBeInTheDocument()
      expect(mockSignUp).not.toHaveBeenCalled()
    })

    it('calls signUp with valid data', async () => {
      const user = userEvent.setup()
      mockSignUp.mockResolvedValue({ error: null })

      render(<SignUpPage />)

      const emailInput = screen.getByLabelText(/email address/i)
      const passwordInput = screen.getByLabelText(/^password$/i)
      const confirmPasswordInput = screen.getByLabelText(/confirm password/i)
      const submitButton = screen.getByRole('button', { name: /create account/i })

      await user.type(emailInput, 'test@example.com')
      await user.type(passwordInput, 'password123')
      await user.type(confirmPasswordInput, 'password123')
      await user.click(submitButton)

      expect(mockSignUp).toHaveBeenCalledWith('test@example.com', 'password123')
    })

    it('shows success message on successful registration', async () => {
      const user = userEvent.setup()
      mockSignUp.mockResolvedValue({ error: null })

      render(<SignUpPage />)

      const emailInput = screen.getByLabelText(/email address/i)
      const passwordInput = screen.getByLabelText(/^password$/i)
      const confirmPasswordInput = screen.getByLabelText(/confirm password/i)
      const submitButton = screen.getByRole('button', { name: /create account/i })

      await user.type(emailInput, 'test@example.com')
      await user.type(passwordInput, 'password123')
      await user.type(confirmPasswordInput, 'password123')
      await user.click(submitButton)

      expect(screen.getByText(/check your email for a verification link/i)).toBeInTheDocument()
    })

    it('shows error message when registration fails', async () => {
      const user = userEvent.setup()
      mockSignUp.mockResolvedValue({ error: { message: 'Email already exists' } })

      render(<SignUpPage />)

      const emailInput = screen.getByLabelText(/email address/i)
      const passwordInput = screen.getByLabelText(/^password$/i)
      const confirmPasswordInput = screen.getByLabelText(/confirm password/i)
      const submitButton = screen.getByRole('button', { name: /create account/i })

      await user.type(emailInput, 'existing@example.com')
      await user.type(passwordInput, 'password123')
      await user.type(confirmPasswordInput, 'password123')
      await user.click(submitButton)

      expect(screen.getByText('Email already exists')).toBeInTheDocument()
    })
  })

  describe('OAuth Registration', () => {
    it('calls signInWithOAuth for Google', async () => {
      const user = userEvent.setup()
      mockSignInWithOAuth.mockResolvedValue({ error: null })

      render(<SignUpPage />)

      const googleButton = screen.getByText(/google/i).closest('button')
      expect(googleButton).toBeInTheDocument()

      await user.click(googleButton!)

      expect(mockSignInWithOAuth).toHaveBeenCalledWith('google')
    })

    it('calls signInWithOAuth for GitHub', async () => {
      const user = userEvent.setup()
      mockSignInWithOAuth.mockResolvedValue({ error: null })

      render(<SignUpPage />)

      const githubButton = screen.getByText(/github/i).closest('button')
      expect(githubButton).toBeInTheDocument()

      await user.click(githubButton!)

      expect(mockSignInWithOAuth).toHaveBeenCalledWith('github')
    })

    it('shows error message when OAuth fails', async () => {
      const user = userEvent.setup()
      mockSignInWithOAuth.mockResolvedValue({ error: { message: 'OAuth failed' } })

      render(<SignUpPage />)

      const googleButton = screen.getByText(/google/i).closest('button')
      await user.click(googleButton!)

      expect(screen.getByText('OAuth failed')).toBeInTheDocument()
    })
  })

  describe('Loading States', () => {
    it('shows loading state during registration', async () => {
      const user = userEvent.setup()
      mockSignUp.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve({ error: null }), 100)))

      render(<SignUpPage />)

      const emailInput = screen.getByLabelText(/email address/i)
      const passwordInput = screen.getByLabelText(/^password$/i)
      const confirmPasswordInput = screen.getByLabelText(/confirm password/i)
      const submitButton = screen.getByRole('button', { name: /create account/i })

      await user.type(emailInput, 'test@example.com')
      await user.type(passwordInput, 'password123')
      await user.type(confirmPasswordInput, 'password123')
      await user.click(submitButton)

      expect(screen.getByText(/creating account/i)).toBeInTheDocument()
    })

    it('disables buttons during OAuth registration', async () => {
      const user = userEvent.setup()
      mockSignInWithOAuth.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve({ error: null }), 100)))

      render(<SignUpPage />)

      const googleButton = screen.getByText(/google/i).closest('button')
      const submitButton = screen.getByRole('button', { name: /create account/i })

      await user.click(googleButton!)

      expect(googleButton).toBeDisabled()
      expect(submitButton).toBeDisabled()
    })
  })

  describe('Accessibility', () => {
    it('has proper form labels', () => {
      render(<SignUpPage />)

      const emailInput = screen.getByLabelText(/email address/i)
      const passwordInput = screen.getByLabelText(/^password$/i)
      const confirmPasswordInput = screen.getByLabelText(/confirm password/i)

      expect(emailInput).toHaveAttribute('type', 'email')
      expect(passwordInput).toHaveAttribute('type', 'password')
      expect(confirmPasswordInput).toHaveAttribute('type', 'password')
    })

    it('has proper autocomplete attributes', () => {
      render(<SignUpPage />)

      const emailInput = screen.getByLabelText(/email address/i)
      const passwordInput = screen.getByLabelText(/^password$/i)
      const confirmPasswordInput = screen.getByLabelText(/confirm password/i)

      expect(emailInput).toHaveAttribute('autoComplete', 'email')
      expect(passwordInput).toHaveAttribute('autoComplete', 'new-password')
      expect(confirmPasswordInput).toHaveAttribute('autoComplete', 'new-password')
    })
  })
})