import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SignInPage from '../signin/page'

// Mock Next.js router
const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
  useSearchParams: () => new URLSearchParams(),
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

describe('SignInPage - Basic Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders sign in form with required elements', () => {
    render(<SignInPage />)

    // Check for main heading
    expect(screen.getByText('Sign in to your account')).toBeInTheDocument()

    // Check for form inputs
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument()

    // Check for submit button
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
  })

  it('renders OAuth buttons', () => {
    render(<SignInPage />)

    expect(screen.getByText(/google/i)).toBeInTheDocument()
    expect(screen.getByText(/github/i)).toBeInTheDocument()
  })

  it('renders navigation links', () => {
    render(<SignInPage />)

    expect(screen.getByText(/forgot your password/i)).toBeInTheDocument()
    expect(screen.getByText(/don't have an account/i)).toBeInTheDocument()
    expect(screen.getByText(/sign up/i)).toBeInTheDocument()
  })

  it('allows user to type in form fields', async () => {
    const user = userEvent.setup()
    render(<SignInPage />)

    const emailInput = screen.getByLabelText(/email address/i)
    const passwordInput = screen.getByLabelText(/password/i)

    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'password123')

    expect(emailInput).toHaveValue('test@example.com')
    expect(passwordInput).toHaveValue('password123')
  })

  it('calls signIn when form is submitted', async () => {
    const user = userEvent.setup()
    mockSignIn.mockResolvedValue({ error: null })

    render(<SignInPage />)

    const emailInput = screen.getByLabelText(/email address/i)
    const passwordInput = screen.getByLabelText(/password/i)
    const submitButton = screen.getByRole('button', { name: /sign in/i })

    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'password123')
    await user.click(submitButton)

    expect(mockSignIn).toHaveBeenCalledWith('test@example.com', 'password123')
  })

  it('shows error message when sign in fails', async () => {
    const user = userEvent.setup()
    mockSignIn.mockResolvedValue({ error: { message: 'Invalid credentials' } })

    render(<SignInPage />)

    const emailInput = screen.getByLabelText(/email address/i)
    const passwordInput = screen.getByLabelText(/password/i)
    const submitButton = screen.getByRole('button', { name: /sign in/i })

    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'wrongpassword')
    await user.click(submitButton)

    expect(screen.getByText('Invalid credentials')).toBeInTheDocument()
  })

  it('calls OAuth sign in when Google button is clicked', async () => {
    const user = userEvent.setup()
    mockSignInWithOAuth.mockResolvedValue({ error: null })

    render(<SignInPage />)

    const googleButton = screen.getByText(/google/i).closest('button')
    expect(googleButton).toBeInTheDocument()

    await user.click(googleButton!)

    expect(mockSignInWithOAuth).toHaveBeenCalledWith('google')
  })

  it('calls OAuth sign in when GitHub button is clicked', async () => {
    const user = userEvent.setup()
    mockSignInWithOAuth.mockResolvedValue({ error: null })

    render(<SignInPage />)

    const githubButton = screen.getByText(/github/i).closest('button')
    expect(githubButton).toBeInTheDocument()

    await user.click(githubButton!)

    expect(mockSignInWithOAuth).toHaveBeenCalledWith('github')
  })
})