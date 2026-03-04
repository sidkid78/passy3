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
      waitlist: {
        Row: {
          id: string
          email: string
          created_at: string
          referral_code: string
          referred_by: string | null
          points: number
        }
        Insert: {
          id?: string
          email: string
          created_at?: string
          referral_code?: string
          referred_by?: string | null
          points?: number
        }
        Update: {
          id?: string
          email?: string
          created_at?: string
          referral_code?: string
          referred_by?: string | null
          points?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          id: string
          full_name: string | null
          avatar_url: string | null
          subscription_tier: 'free' | 'plus'
          stripe_customer_id: string | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id: string
          full_name?: string | null
          avatar_url?: string | null
          subscription_tier?: 'free' | 'plus'
          stripe_customer_id?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          full_name?: string | null
          avatar_url?: string | null
          subscription_tier?: 'free' | 'plus'
          stripe_customer_id?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      events: {
        Row: {
          id: string
          owner_id: string
          name: string
          event_date: string | null
          location: string | null
          budget_total: number | null
          theme_state: Json | null
          is_archived: boolean | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          owner_id: string
          name: string
          event_date?: string | null
          location?: string | null
          budget_total?: number | null
          theme_state?: Json | null
          is_archived?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          owner_id?: string
          name?: string
          event_date?: string | null
          location?: string | null
          budget_total?: number | null
          theme_state?: Json | null
          is_archived?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "events_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      collaborators: {
        Row: {
          id: string
          event_id: string
          user_id: string
          role: 'owner' | 'planner' | 'viewer' | null
          invited_email: string | null
          joined_at: string | null
        }
        Insert: {
          id?: string
          event_id: string
          user_id: string
          role?: 'owner' | 'planner' | 'viewer' | null
          invited_email?: string | null
          joined_at?: string | null
        }
        Update: {
          id?: string
          event_id?: string
          user_id?: string
          role?: 'owner' | 'planner' | 'viewer' | null
          invited_email?: string | null
          joined_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "collaborators_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "collaborators_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      mood_boards: {
        Row: {
          id: string
          event_id: string
          category: 'venue' | 'table' | 'invitation' | 'cake' | 'decor'
          image_url: string
          prompt_used: string | null
          color_palette: Json | null
          is_active: boolean | null
          created_at: string | null
        }
        Insert: {
          id?: string
          event_id: string
          category: 'venue' | 'table' | 'invitation' | 'cake' | 'decor'
          image_url: string
          prompt_used?: string | null
          color_palette?: Json | null
          is_active?: boolean | null
          created_at?: string | null
        }
        Update: {
          id?: string
          event_id?: string
          category?: 'venue' | 'table' | 'invitation' | 'cake' | 'decor'
          image_url?: string
          prompt_used?: string | null
          color_palette?: Json | null
          is_active?: boolean | null
          created_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mood_boards_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          }
        ]
      }
      guests: {
        Row: {
          id: string
          event_id: string
          first_name: string
          last_name: string | null
          email: string | null
          rsvp_status: 'confirmed' | 'pending' | 'declined' | null
          dietary_requirements: string[] | null
          plus_one_count: number | null
          thank_you_sent: boolean | null
          created_at: string | null
        }
        Insert: {
          id?: string
          event_id: string
          first_name: string
          last_name?: string | null
          email?: string | null
          rsvp_status?: 'confirmed' | 'pending' | 'declined' | null
          dietary_requirements?: string[] | null
          plus_one_count?: number | null
          thank_you_sent?: boolean | null
          created_at?: string | null
        }
        Update: {
          id?: string
          event_id?: string
          first_name?: string
          last_name?: string | null
          email?: string | null
          rsvp_status?: 'confirmed' | 'pending' | 'declined' | null
          dietary_requirements?: string[] | null
          plus_one_count?: number | null
          thank_you_sent?: boolean | null
          created_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "guests_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          }
        ]
      }
      budget_items: {
        Row: {
          id: string
          event_id: string
          category: string
          item_name: string
          amount_planned: number | null
          amount_spent: number | null
          notes: string | null
          ai_optimization_tip: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          event_id: string
          category: string
          item_name: string
          amount_planned?: number | null
          amount_spent?: number | null
          notes?: string | null
          ai_optimization_tip?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          event_id?: string
          category?: string
          item_name?: string
          amount_planned?: number | null
          amount_spent?: number | null
          notes?: string | null
          ai_optimization_tip?: string | null
          created_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "budget_items_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          }
        ]
      }
      tasks: {
        Row: {
          id: string
          event_id: string
          title: string
          description: string | null
          status: 'todo' | 'in_progress' | 'completed' | null
          timeline_bucket: '3_months_before' | '1_month_before' | 'week_of' | 'day_of'
          assigned_to: string | null
          is_ai_suggested: boolean | null
          due_date: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          event_id: string
          title: string
          description?: string | null
          status?: 'todo' | 'in_progress' | 'completed' | null
          timeline_bucket: '3_months_before' | '1_month_before' | 'week_of' | 'day_of'
          assigned_to?: string | null
          is_ai_suggested?: boolean | null
          due_date?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          event_id?: string
          title?: string
          description?: string | null
          status?: 'todo' | 'in_progress' | 'completed' | null
          timeline_bucket?: '3_months_before' | '1_month_before' | 'week_of' | 'day_of'
          assigned_to?: string | null
          is_ai_suggested?: boolean | null
          due_date?: string | null
          created_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          }
        ]
      }
      vendors: {
        Row: {
          id: string
          name: string
          category: string
          rating: number | null
          website_url: string | null
          image_url: string | null
          verified_by_google_grounding: boolean | null
          location_data: Json | null
          tags: string[] | null
        }
        Insert: {
          id?: string
          name: string
          category: string
          rating?: number | null
          website_url?: string | null
          image_url?: string | null
          verified_by_google_grounding?: boolean | null
          location_data?: Json | null
          tags?: string[] | null
        }
        Update: {
          id?: string
          name?: string
          category?: string
          rating?: number | null
          website_url?: string | null
          image_url?: string | null
          verified_by_google_grounding?: boolean | null
          location_data?: Json | null
          tags?: string[] | null
        }
        Relationships: []
      }
      event_vendors: {
        Row: {
          event_id: string
          vendor_id: string
          match_score: number | null
        }
        Insert: {
          event_id: string
          vendor_id: string
          match_score?: number | null
        }
        Update: {
          event_id?: string
          vendor_id?: string
          match_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "event_vendors_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_vendors_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_waitlist_rank: {
        Args: {
          user_email: string
        }
        Returns: { rank: number; total_count: number }[]
      }
      join_waitlist_with_referral: {
        Args: {
          user_email: string
          ref_code: string | null
        }
        Returns: undefined
      }
      get_event_role: {
        Args: {
          check_event_id: string
        }
        Returns: 'owner' | 'planner' | 'viewer'
      }
    }
    Enums: {
      user_subscription_tier: 'free' | 'plus'
      collaboration_role: 'owner' | 'planner' | 'viewer'
      rsvp_status: 'confirmed' | 'pending' | 'declined'
      mood_board_category: 'venue' | 'table' | 'invitation' | 'cake' | 'decor'
      task_status: 'todo' | 'in_progress' | 'completed'
      task_timeline: '3_months_before' | '1_month_before' | 'week_of' | 'day_of'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
