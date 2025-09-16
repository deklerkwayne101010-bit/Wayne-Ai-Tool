export default function AuthCodeErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Authentication Error
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            There was a problem with your authentication. This could be due to an expired link or invalid credentials.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <div className="space-y-4">
            <p className="text-gray-600 dark:text-gray-300">
              Please try one of the following:
            </p>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
              <li>Sign in again with your email and password</li>
              <li>Use the &quot;Forgot Password&quot; link if you&apos;ve forgotten your password</li>
              <li>Try signing up if you don&apos;t have an account yet</li>
            </ul>
          </div>

          <div className="mt-6 space-y-3">
            <a
              href="/auth/signin"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors inline-block text-center"
            >
              Go to Sign In
            </a>
            <a
              href="/auth/signup"
              className="w-full bg-white hover:bg-gray-50 text-blue-600 border border-blue-600 font-semibold py-3 px-4 rounded-lg transition-colors inline-block text-center"
            >
              Create Account
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}