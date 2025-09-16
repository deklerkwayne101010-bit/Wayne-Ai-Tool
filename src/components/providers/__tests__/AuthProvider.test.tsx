import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AuthProvider, useAuth } from '../AuthProvider'
import { supabase } from '@/lib/supabase'

// Mock Supabase with proper typing
const mockGetSession = jest.fn()
const mockOnAuthStateChange = jest.fn()
const mockSignUp = jest.fn()
const mockSignInWithPassword = jest.fn()
const mockSignInWithOAuth = jest.fn()
const mockSignOut = jest.fn()
const mockResetPasswordForEmail = jest.fn()
const mockUpdateUser = jest.fn()

jest.mock('@supabase/supabase-js', () => ({
  createClient: jest.fn(() => ({
    auth: {
      getSession: mockGetSession,
      onAuthStateChange: mockOnAuthStateChange,
      signUp: mockSignUp,
      signInWithPassword: mockSignInWithPassword,
      signInWithOAuth: mockSignInWithOAuth,
      signOut: mockSignOut,
      resetPasswordForEmail: mockResetPasswordForEmail,
      updateUser: mockUpdateUser,
    }
  }))
}))

// Mock Next.js router
const mockPush = jest.fn()
const mockReplace = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: mockReplace,
  })
}))

// Test component to access auth context
function TestComponent() {
  const auth = useAuth()
  return (
    <div>
      <div data-testid="user">{auth.user ? 'logged-in' : 'logged-out'}</div>
      <div data-testid="loading">{auth.loading ? 'loading' : 'loaded'}</div>
      <button onClick={() => auth.signIn('test@example.com', 'password')}>
        Sign In
      </button>
      <button onClick={() => auth.signUp('test@example.com', 'password')}>
        Sign Up
      </button>
      <button onClick={() => auth.signOut()}>Sign Out</button>
      <button onClick={() => auth.resetPassword('test@example.com')}>
        Reset Password
      </button>
    </div>
  )
}

describe('AuthProvider', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockPush.mockClear()
    mockReplace.mockClear()
    mockOnAuthStateChange.mockReturnValue({
      data: { subscription: { unsubscribe: jest.fn() } }
    })
  })

  describe('Initial state', () => {
    it('should show loading state initially', async () => {
      mockGetSession.mockResolvedValue({
        data: { session: null },
        error: null
      })

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      )

      expect(screen.getByTestId('loading')).toHaveTextContent('loading')
      expect(screen.getByTestId('user')).toHaveTextContent('logged-out')

      await waitFor(() => {
        expect(screen.getByTestId('loading')).toHaveTextContent('loaded')
      })
    })

    it('should handle session retrieval error', async () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()
      mockGetSession.mockResolvedValue({
        data: { session: null },
        error: new Error('Session error')
      })

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      )

      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith('Error getting session:', expect.any(Error))
      })

      consoleSpy.mockRestore()
    })
  })

  describe('Authentication methods', () => {
    beforeEach(() => {
      mockGetSession.mockResolvedValue({
        data: { session: null },
        error: null
      })
    })

    describe('signIn', () => {
      it('should call signInWithPassword with correct credentials', async () => {
        const user = userEvent.setup()
        mockSignInWithPassword.mockResolvedValue({
          data: { user: { id: '1', email: 'test@example.com' }, session: {} },
          error: null
        })

        render(
          <AuthProvider>
            <TestComponent />
          </AuthProvider>
        )

        await user.click(screen.getByText('Sign In'))

        await waitFor(() => {
          expect(mockSignInWithPassword).toHaveBeenCalledWith({
            email: 'test@example.com',
            password: 'password'
          })
        })
      })

      it('should redirect to dashboard on successful sign in', async () => {
        const user = userEvent.setup()
        mockSignInWithPassword.mockResolvedValue({
          data: { user: { id: '1', email: 'test@example.com' }, session: {} },
          error: null
        })

        render(
          <AuthProvider>
            <TestComponent />
          </AuthProvider>
        )

        await user.click(screen.getByText('Sign In'))

        await waitFor(() => {
          expect(mockPush).toHaveBeenCalledWith('/dashboard')
        })
      })

      it('should handle sign in error', async () => {
        const user = userEvent.setup()
        const mockError = new Error('Invalid credentials')
        mockSignInWithPassword.mockResolvedValue({
          data: { user: null, session: null },
          error: mockError
        })

        render(
          <AuthProvider>
            <TestComponent />
          </AuthProvider>
        )

        await user.click(screen.getByText('Sign In'))

        await waitFor(() => {
          expect(mockSignInWithPassword).toHaveBeenCalled()
        })
        // Error handling is done in the component, not provider
      })
    })

    describe('signUp', () => {
      it('should call signUp with correct credentials and redirect URL', async () => {
        const user = userEvent.setup()
        mockSignUp.mockResolvedValue({
          data: { user: { id: '1', email: 'test@example.com' }, session: null },
          error: null
        })

        // Mock window.location
        Object.defineProperty(window, 'location', {
          value: { origin: 'http://localhost:3000' },
          writable: true
        })

        render(
          <AuthProvider>
            <TestComponent />
          </AuthProvider>
        )

        await user.click(screen.getByText('Sign Up'))

        await waitFor(() => {
          expect(mockSignUp).toHaveBeenCalledWith({
            email: 'test@example.com',
            password: 'password',
            options: {
              emailRedirectTo: 'http://localhost:3000/auth/callback'
            }
          })
        })
      })
    })

    describe('signInWithOAuth', () => {
      it('should call signInWithOAuth with correct provider', async () => {
        mockSignInWithOAuth.mockResolvedValue({ error: null })

        const TestOAuthComponent = () => {
          const auth = useAuth()
          return (
            <button onClick={() => auth.signInWithOAuth('google')}>
              OAuth Sign In
            </button>
          )
        }

        const user = userEvent.setup()
        render(
          <AuthProvider>
            <TestOAuthComponent />
          </AuthProvider>
        )

        await user.click(screen.getByText('OAuth Sign In'))

        await waitFor(() => {
          expect(mockSignInWithOAuth).toHaveBeenCalledWith({
            provider: 'google',
            options: {
              redirectTo: 'http://localhost:3000/auth/callback'
            }
          })
        })
      })
    })

    describe('signOut', () => {
      it('should call signOut and redirect to home', async () => {
        const user = userEvent.setup()
        mockSignOut.mockResolvedValue({ error: null })

        render(
          <AuthProvider>
            <TestComponent />
          </AuthProvider>
        )

        await user.click(screen.getByText('Sign Out'))

        await waitFor(() => {
          expect(mockSignOut).toHaveBeenCalled()
          expect(mockPush).toHaveBeenCalledWith('/')
        })
      })
    })

    describe('resetPassword', () => {
      it('should call resetPasswordForEmail with correct email and redirect URL', async () => {
        const user = userEvent.setup()
        mockResetPasswordForEmail.mockResolvedValue({ error: null })

        render(
          <AuthProvider>
            <TestComponent />
          </AuthProvider>
        )

        await user.click(screen.getByText('Reset Password'))

        await waitFor(() => {
          expect(mockResetPasswordForEmail).toHaveBeenCalledWith(
            'test@example.com',
            {
              redirectTo: 'http://localhost:3000/auth/reset-password'
            }
          )
        })
      })
    })
  })

  describe('Auth state changes', () => {
    it('should handle SIGNED_IN event', async () => {
      mockOnAuthStateChange.mockImplementation((callback) => {
        // Simulate auth state change callback
        const mockSession = { user: { id: '1', email: 'test@example.com' } }
        callback('SIGNED_IN', mockSession)
        return { data: { subscription: { unsubscribe: jest.fn() } } }
      })

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      )

      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith('/dashboard')
      })
    })

    it('should handle SIGNED_OUT event', async () => {
      mockOnAuthStateChange.mockImplementation((callback) => {
        // Simulate auth state change callback
        callback('SIGNED_OUT', null)
        return { data: { subscription: { unsubscribe: jest.fn() } } }
      })

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      )

      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith('/')
      })
    })
  })

  describe('useAuth hook', () => {
    it('should throw error when used outside AuthProvider', () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()

      expect(() => {
        render(<TestComponent />)
      }).toThrow('useAuth must be used within an AuthProvider')

      consoleSpy.mockRestore()
    })
  })
})