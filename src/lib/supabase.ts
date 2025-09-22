import { createClient } from '@supabase/supabase-js'

const supabaseDatabaseUrl = process.env.SUPABASE_DATABASE_URL
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true'

// Function to extract Supabase project URL from database URL (fallback)
function getSupabaseUrl(databaseUrl: string): string {
  if (!databaseUrl || databaseUrl === 'your_supabase_database_url_here') {
    return 'https://demo.supabase.co'
  }
  try {
    const url = new URL(databaseUrl)
    const host = url.host // e.g., db.project-ref.supabase.co
    const projectRef = host.replace(/^db\./, '').replace(/\.supabase\.co$/, '')
    return `https://${projectRef}.supabase.co`
  } catch {
    throw new Error(`Invalid SUPABASE_DATABASE_URL format: ${databaseUrl}`)
  }
}

const finalSupabaseUrl = supabaseUrl || (supabaseDatabaseUrl ? getSupabaseUrl(supabaseDatabaseUrl) : 'https://demo.supabase.co')

// Create Supabase client for client-side operations (limited permissions)
// In demo mode, use a dummy URL that won't cause validation errors
export const supabase = createClient(
  isDemoMode ? 'https://demo.supabase.co' : finalSupabaseUrl,
  isDemoMode ? 'demo-key' : (supabaseAnonKey || 'demo-key'),
  {
    auth: {
      persistSession: !isDemoMode
    }
  }
)

// Create Supabase client for server-side operations (elevated permissions)
// This client bypasses RLS and has full database access
export const supabaseAdmin = createClient(
  isDemoMode ? 'https://demo.supabase.co' : finalSupabaseUrl,
  isDemoMode ? 'demo-key' : (supabaseServiceRoleKey || supabaseAnonKey || 'demo-key'),
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
)

// Database types (will be updated based on schema)
export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          name: string
          role: string
          credit_balance: number
          subscription_tier: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          name: string
          role?: string
          credit_balance?: number
          subscription_tier?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string
          role?: string
          credit_balance?: number
          subscription_tier?: string
          created_at?: string
          updated_at?: string
        }
      }
      credits: {
        Row: {
          id: string
          user_id: string
          amount: number
          type: string
          description: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          amount: number
          type: string
          description: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          amount?: number
          type?: string
          description?: string
          created_at?: string
        }
      }
      properties: {
        Row: {
          id: string
          user_id: string
          title: string
          bedrooms: number
          bathrooms: number
          size_sqm: number
          location: string
          price: number
          description: string
          ai_generated_description: string
          status: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          bedrooms: number
          bathrooms: number
          size_sqm: number
          location: string
          price: number
          description?: string
          ai_generated_description?: string
          status?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          bedrooms?: number
          bathrooms?: number
          size_sqm?: number
          location?: string
          price?: number
          description?: string
          ai_generated_description?: string
          status?: string
          created_at?: string
          updated_at?: string
        }
      }
      crm_contacts: {
        Row: {
          id: string
          user_id: string
          name: string
          phone: string
          email: string
          lead_status: string
          budget_min: number
          budget_max: number
          preferred_locations: string[]
          notes: string
          last_contacted: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          phone: string
          email?: string
          lead_status?: string
          budget_min?: number
          budget_max?: number
          preferred_locations?: string[]
          notes?: string
          last_contacted?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          phone?: string
          email?: string
          lead_status?: string
          budget_min?: number
          budget_max?: number
          preferred_locations?: string[]
          notes?: string
          last_contacted?: string
          created_at?: string
          updated_at?: string
        }
      }
      deals: {
        Row: {
          id: string
          user_id: string
          property_id: string
          contact_id: string
          stage: string
          value: number
          commission: number
          notes: string
          expected_close_date: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          property_id: string
          contact_id: string
          stage?: string
          value: number
          commission?: number
          notes?: string
          expected_close_date?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          property_id?: string
          contact_id?: string
          stage?: string
          value?: number
          commission?: number
          notes?: string
          expected_close_date?: string
          created_at?: string
          updated_at?: string
        }
      }
      transactions: {
        Row: {
          id: string
          user_id: string
          type: string
          amount: number
          credits: number
          status: string
          reference: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: string
          amount: number
          credits: number
          status?: string
          reference?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: string
          amount?: number
          credits?: number
          status?: string
          reference?: string
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}