// Demo mode configuration and utilities

export const isDemoMode = (): boolean => {
  return process.env.NEXT_PUBLIC_DEMO_MODE === 'true' ||
         process.env.DEMO_MODE === 'true' ||
         process.env.NODE_ENV === 'development'
}

export const DEMO_USER = {
  id: 'demo-user-id',
  email: 'demo@wayne.ai',
  user_metadata: {
    name: 'Demo User'
  },
  app_metadata: {},
  aud: 'authenticated',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  role: 'authenticated'
}

export const DEMO_SESSION = {
  access_token: 'demo-access-token',
  refresh_token: 'demo-refresh-token',
  expires_in: 3600,
  expires_at: Date.now() / 1000 + 3600,
  token_type: 'bearer',
  user: DEMO_USER
}

export const DEMO_USER_DATA = {
  credit_balance: 1000 // Unlimited credits for demo
}