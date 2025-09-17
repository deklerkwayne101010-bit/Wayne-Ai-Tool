import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.PUBLIC_SUPABASE_URL || 'https://demo.supabase.co'
const supabaseAnonKey = process.env.PUBLIC_SUPABASE_ANON_KEY || 'demo-key'
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
const supabaseDatabaseUrl = process.env.SUPABASE_DATABASE_URL

// Create Supabase client for client-side operations (limited permissions)
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true
  }
})

// Create Supabase client for server-side operations (elevated permissions)
// This client bypasses RLS and has full database access
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey || supabaseAnonKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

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