export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      auth_events: {
        Row: {
          created_at: string
          event_type: string
          id: string
          identifier: string
          ip_address: string | null
          metadata: Json | null
          success: boolean
        }
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          identifier: string
          ip_address?: string | null
          metadata?: Json | null
          success: boolean
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          identifier?: string
          ip_address?: string | null
          metadata?: Json | null
          success?: boolean
        }
        Relationships: []
      }
      game_hands: {
        Row: {
          answered_at: string | null
          board_cards: string[] | null
          correct_action: Database["public"]["Enums"]["player_action"]
          correct_sizing_bb: number | null
          created_at: string
          explanation: string | null
          facing_action: Database["public"]["Enums"]["facing_action_type"]
          facing_amount_bb: number | null
          hand_notation: string
          hero_position: string
          id: string
          is_admin_action: boolean | null
          is_correct: boolean | null
          num_players: number | null
          pot_bb: number | null
          session_id: string | null
          spot_type: string
          stack_bb: number
          street: Database["public"]["Enums"]["poker_street"]
          user_action: Database["public"]["Enums"]["player_action"] | null
          user_id: string
          user_sizing_bb: number | null
          villain_position: string | null
        }
        Insert: {
          answered_at?: string | null
          board_cards?: string[] | null
          correct_action: Database["public"]["Enums"]["player_action"]
          correct_sizing_bb?: number | null
          created_at?: string
          explanation?: string | null
          facing_action?: Database["public"]["Enums"]["facing_action_type"]
          facing_amount_bb?: number | null
          hand_notation: string
          hero_position: string
          id?: string
          is_admin_action?: boolean | null
          is_correct?: boolean | null
          num_players?: number | null
          pot_bb?: number | null
          session_id?: string | null
          spot_type: string
          stack_bb: number
          street?: Database["public"]["Enums"]["poker_street"]
          user_action?: Database["public"]["Enums"]["player_action"] | null
          user_id: string
          user_sizing_bb?: number | null
          villain_position?: string | null
        }
        Update: {
          answered_at?: string | null
          board_cards?: string[] | null
          correct_action?: Database["public"]["Enums"]["player_action"]
          correct_sizing_bb?: number | null
          created_at?: string
          explanation?: string | null
          facing_action?: Database["public"]["Enums"]["facing_action_type"]
          facing_amount_bb?: number | null
          hand_notation?: string
          hero_position?: string
          id?: string
          is_admin_action?: boolean | null
          is_correct?: boolean | null
          num_players?: number | null
          pot_bb?: number | null
          session_id?: string | null
          spot_type?: string
          stack_bb?: number
          street?: Database["public"]["Enums"]["poker_street"]
          user_action?: Database["public"]["Enums"]["player_action"] | null
          user_id?: string
          user_sizing_bb?: number | null
          villain_position?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "game_hands_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          best_streak: number
          correct_streak: number
          created_at: string
          current_streak: number
          hands_today: number
          id: string
          last_completed_day: string | null
          last_hand_date: string | null
          last_session_date: string | null
          postflop_hands_today: number
          postflop_last_hand_date: string | null
          timezone: string
          total_sessions: number
          updated_at: string
          username: string | null
          xp: number
          xp_awarded_at: string | null
          xp_awarded_today: boolean
        }
        Insert: {
          best_streak?: number
          correct_streak?: number
          created_at?: string
          current_streak?: number
          hands_today?: number
          id: string
          last_completed_day?: string | null
          last_hand_date?: string | null
          last_session_date?: string | null
          postflop_hands_today?: number
          postflop_last_hand_date?: string | null
          timezone?: string
          total_sessions?: number
          updated_at?: string
          username?: string | null
          xp?: number
          xp_awarded_at?: string | null
          xp_awarded_today?: boolean
        }
        Update: {
          best_streak?: number
          correct_streak?: number
          created_at?: string
          current_streak?: number
          hands_today?: number
          id?: string
          last_completed_day?: string | null
          last_hand_date?: string | null
          last_session_date?: string | null
          postflop_hands_today?: number
          postflop_last_hand_date?: string | null
          timezone?: string
          total_sessions?: number
          updated_at?: string
          username?: string | null
          xp?: number
          xp_awarded_at?: string | null
          xp_awarded_today?: boolean
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          created_at: string
          endpoint: string
          id: string
          identifier: string
          request_count: number
          window_key: string
        }
        Insert: {
          created_at?: string
          endpoint: string
          id?: string
          identifier: string
          request_count?: number
          window_key: string
        }
        Update: {
          created_at?: string
          endpoint?: string
          id?: string
          identifier?: string
          request_count?: number
          window_key?: string
        }
        Relationships: []
      }
      sessions: {
        Row: {
          completed: boolean | null
          created_at: string | null
          hands: Json | null
          id: string
          score: number | null
          session_date: string | null
          user_id: string
        }
        Insert: {
          completed?: boolean | null
          created_at?: string | null
          hands?: Json | null
          id?: string
          score?: number | null
          session_date?: string | null
          user_id: string
        }
        Update: {
          completed?: boolean | null
          created_at?: string | null
          hands?: Json | null
          id?: string
          score?: number | null
          session_date?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      game_hands_secure: {
        Row: {
          answered_at: string | null
          board_cards: string[] | null
          correct_action: Database["public"]["Enums"]["player_action"] | null
          correct_sizing_bb: number | null
          created_at: string | null
          explanation: string | null
          facing_action: Database["public"]["Enums"]["facing_action_type"] | null
          facing_amount_bb: number | null
          hand_notation: string | null
          hero_position: string | null
          id: string | null
          is_correct: boolean | null
          num_players: number | null
          pot_bb: number | null
          session_id: string | null
          spot_type: string | null
          stack_bb: number | null
          street: Database["public"]["Enums"]["poker_street"] | null
          user_action: Database["public"]["Enums"]["player_action"] | null
          user_id: string | null
          user_sizing_bb: number | null
          villain_position: string | null
        }
        Insert: {
          answered_at?: string | null
          board_cards?: string[] | null
          correct_action?: never
          correct_sizing_bb?: never
          created_at?: string | null
          explanation?: never
          facing_action?: Database["public"]["Enums"]["facing_action_type"] | null
          facing_amount_bb?: number | null
          hand_notation?: string | null
          hero_position?: string | null
          id?: string | null
          is_correct?: boolean | null
          num_players?: number | null
          pot_bb?: number | null
          session_id?: string | null
          spot_type?: string | null
          stack_bb?: number | null
          street?: Database["public"]["Enums"]["poker_street"] | null
          user_action?: Database["public"]["Enums"]["player_action"] | null
          user_id?: string | null
          user_sizing_bb?: number | null
          villain_position?: string | null
        }
        Update: {
          answered_at?: string | null
          board_cards?: string[] | null
          correct_action?: never
          correct_sizing_bb?: never
          created_at?: string | null
          explanation?: never
          facing_action?: Database["public"]["Enums"]["facing_action_type"] | null
          facing_amount_bb?: number | null
          hand_notation?: string | null
          hero_position?: string | null
          id?: string | null
          is_correct?: boolean | null
          num_players?: number | null
          pot_bb?: number | null
          session_id?: string | null
          spot_type?: string | null
          stack_bb?: number | null
          street?: Database["public"]["Enums"]["poker_street"] | null
          user_action?: Database["public"]["Enums"]["player_action"] | null
          user_id?: string | null
          user_sizing_bb?: number | null
          villain_position?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "game_hands_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "sessions"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      admin_reset_daily_limit: { Args: never; Returns: Json }
      admin_reset_streak_and_progress: { Args: never; Returns: Json }
      check_daily_limit_reached: {
        Args: { p_user_id: string }
        Returns: boolean
      }
      check_postflop_daily_limit_reached: {
        Args: { p_user_id: string }
        Returns: boolean
      }
      check_rate_limit: {
        Args: {
          p_endpoint: string
          p_identifier: string
          p_max_requests?: number
          p_window_minutes?: number
        }
        Returns: {
          allowed: boolean
          current_count: number
          reset_at: string
        }[]
      }
      cleanup_rate_limits: { Args: never; Returns: number }
      export_user_data: { Args: never; Returns: Json }
      get_user_current_date: { Args: { p_user_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
      facing_action_type: "none" | "bet" | "raise" | "all_in"
      player_action:
        | "fold"
        | "check"
        | "call"
        | "bet"
        | "raise"
        | "open"
        | "shove"
        | "3bet"
        | "allin"
      poker_street: "preflop" | "flop" | "turn" | "river"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
      facing_action_type: ["none", "bet", "raise", "all_in"],
      player_action: [
        "fold",
        "check",
        "call",
        "bet",
        "raise",
        "open",
        "shove",
        "3bet",
        "allin",
      ],
      poker_street: ["preflop", "flop", "turn", "river"],
    },
  },
} as const
