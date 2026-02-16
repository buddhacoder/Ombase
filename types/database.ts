export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      investors: {
        Row: {
          id: string
          created_at: string
          email: string
          full_name: string | null
          avatar_url: string | null
        }
        Insert: {
          id: string
          created_at?: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
        }
        Update: {
          id?: string
          created_at?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
        }
      }
      portfolios: {
        Row: {
          id: string
          investor_id: string
          name: string
          description: string | null
          created_at: string
        }
        Insert: {
          id?: string
          investor_id: string
          name: string
          description?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          investor_id?: string
          name?: string
          description?: string | null
          created_at?: string
        }
      }
      assets: {
        Row: {
          id: string
          portfolio_id: string
          name: string
          address: string
          property_type: string
          purchase_price: number | null
          purchase_date: string | null
          current_value: number | null
          created_at: string
        }
        Insert: {
          id?: string
          portfolio_id: string
          name: string
          address: string
          property_type: string
          purchase_price?: number | null
          purchase_date?: string | null
          current_value?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          portfolio_id?: string
          name?: string
          address?: string
          property_type?: string
          purchase_price?: number | null
          purchase_date?: string | null
          current_value?: number | null
          created_at?: string
        }
      }
      units: {
        Row: {
          id: string
          asset_id: string
          unit_number: string
          beds: number | null
          baths: number | null
          sqft: number | null
          status: string
          created_at: string
        }
        Insert: {
          id?: string
          asset_id: string
          unit_number: string
          beds?: number | null
          baths?: number | null
          sqft?: number | null
          status: string
          created_at?: string
        }
        Update: {
          id?: string
          asset_id?: string
          unit_number?: string
          beds?: number | null
          baths?: number | null
          sqft?: number | null
          status?: string
          created_at?: string
        }
      }
      tenants: {
        Row: {
          id: string
          investor_id: string
          first_name: string
          last_name: string
          email: string | null
          phone: string | null
          hud_status: boolean
          created_at: string
        }
        Insert: {
          id?: string
          investor_id: string
          first_name: string
          last_name: string
          email?: string | null
          phone?: string | null
          hud_status?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          investor_id?: string
          first_name?: string
          last_name?: string
          email?: string | null
          phone?: string | null
          hud_status?: boolean
          created_at?: string
        }
      }
      leases: {
        Row: {
          id: string
          unit_id: string
          tenant_id: string
          start_date: string
          end_date: string | null
          rent_amount: number
          deposit_amount: number | null
          status: string
          created_at: string
        }
        Insert: {
          id?: string
          unit_id: string
          tenant_id: string
          start_date: string
          end_date?: string | null
          rent_amount: number
          deposit_amount?: number | null
          status: string
          created_at?: string
        }
        Update: {
          id?: string
          unit_id?: string
          tenant_id?: string
          start_date?: string
          end_date?: string | null
          rent_amount?: number
          deposit_amount?: number | null
          status?: string
          created_at?: string
        }
      }
      transactions: {
        Row: {
          id: string
          asset_id: string | null
          portfolio_id: string | null
          type: 'income' | 'expense'
          category: string
          amount: number
          date: string
          description: string | null
          created_at: string
        }
        Insert: {
          id?: string
          asset_id?: string | null
          portfolio_id?: string | null
          type: 'income' | 'expense'
          category: string
          amount: number
          date: string
          description?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          asset_id?: string | null
          portfolio_id?: string | null
          type?: 'income' | 'expense'
          category?: string
          amount?: number
          date?: string
          description?: string | null
          created_at?: string
        }
      }
      loans: {
        Row: {
          id: string
          asset_id: string
          lender: string
          principal_amount: number
          interest_rate: number
          term_months: number
          start_date: string
          created_at: string
        }
        Insert: {
          id?: string
          asset_id: string
          lender: string
          principal_amount: number
          interest_rate: number
          term_months: number
          start_date: string
          created_at?: string
        }
        Update: {
          id?: string
          asset_id?: string
          lender?: string
          principal_amount?: number
          interest_rate?: number
          term_months?: number
          start_date?: string
          created_at?: string
        }
      }
      hud_compliance: {
        Row: {
          id: string
          unit_id: string
          inspection_date: string | null
          status: string
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          unit_id: string
          inspection_date?: string | null
          status: string
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          unit_id?: string
          inspection_date?: string | null
          status?: string
          notes?: string | null
          created_at?: string
        }
      }
      maintenance: {
        Row: {
          id: string
          unit_id: string
          issue: string
          status: string
          priority: string
          created_at: string
        }
        Insert: {
          id?: string
          unit_id: string
          issue: string
          status: string
          priority: string
          created_at?: string
        }
        Update: {
          id?: string
          unit_id?: string
          issue?: string
          status?: string
          priority?: string
          created_at?: string
        }
      }
      valuations: {
        Row: {
          id: string
          asset_id: string
          valuation_amount: number
          valuation_date: string
          source: string
          created_at: string
        }
        Insert: {
          id?: string
          asset_id: string
          valuation_amount: number
          valuation_date: string
          source: string
          created_at?: string
        }
        Update: {
          id?: string
          asset_id?: string
          valuation_amount?: number
          valuation_date?: string
          source?: string
          created_at?: string
        }
      }
      tax_events: {
        Row: {
          id: string
          asset_id: string
          event_type: string
          amount: number
          date: string
          created_at: string
        }
        Insert: {
          id?: string
          asset_id: string
          event_type: string
          amount: number
          date: string
          created_at?: string
        }
        Update: {
          id?: string
          asset_id?: string
          event_type?: string
          amount?: number
          date?: string
          created_at?: string
        }
      }
      market_data: {
        Row: {
          id: string
          indicator_name: string
          value: number
          date: string
          created_at: string
        }
        Insert: {
          id?: string
          indicator_name: string
          value: number
          date: string
          created_at?: string
        }
        Update: {
          id?: string
          indicator_name?: string
          value?: number
          date?: string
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
