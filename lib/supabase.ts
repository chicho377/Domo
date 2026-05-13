import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      reservations: {
        Row: {
          id: string
          guest_name: string
          guest_email: string
          guest_phone: string
          check_in: string
          check_out: string
          guests: number
          total_price: number
          status: 'pending' | 'confirmed' | 'cancelled'
          notes: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['reservations']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['reservations']['Insert']>
      }
      blocked_dates: {
        Row: {
          id: string
          date: string
          reason: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['blocked_dates']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['blocked_dates']['Insert']>
      }
      pricing: {
        Row: {
          id: string
          name: string
          price_per_night: number
          weekend_price: number
          min_nights: number
          is_active: boolean
        }
        Insert: Omit<Database['public']['Tables']['pricing']['Row'], 'id'>
        Update: Partial<Database['public']['Tables']['pricing']['Insert']>
      }
    }
  }
}
