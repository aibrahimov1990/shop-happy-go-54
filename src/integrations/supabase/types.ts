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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      app_events: {
        Row: {
          created_at: string
          duration_ms: number | null
          event_type: string
          id: string
          platform: string | null
          screen: string | null
          session_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_ms?: number | null
          event_type: string
          id?: string
          platform?: string | null
          screen?: string | null
          session_id: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          duration_ms?: number | null
          event_type?: string
          id?: string
          platform?: string | null
          screen?: string | null
          session_id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      app_first_order_discounts: {
        Row: {
          code: string
          created_at: string
          shopify_discount_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          shopify_discount_id?: string | null
          user_id: string
        }
        Update: {
          code?: string
          created_at?: string
          shopify_discount_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      app_launch_credits: {
        Row: {
          code: string
          email: string
          email_normalised: string
          id: string
          issued_at: string
          redeemed_at: string | null
          revoked_at: string | null
          revoked_reason: string | null
          shopify_customer_id: string | null
          shopify_discount_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          email: string
          email_normalised: string
          id?: string
          issued_at?: string
          redeemed_at?: string | null
          revoked_at?: string | null
          revoked_reason?: string | null
          shopify_customer_id?: string | null
          shopify_discount_id?: string | null
          user_id: string
        }
        Update: {
          code?: string
          email?: string
          email_normalised?: string
          id?: string
          issued_at?: string
          redeemed_at?: string | null
          revoked_at?: string | null
          revoked_reason?: string | null
          shopify_customer_id?: string | null
          shopify_discount_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      broadcasts: {
        Row: {
          anonymous_recipients: number
          body: string
          cancelled_at: string | null
          completed_at: string | null
          created_at: string
          dominant_error_code: string | null
          error_breakdown: NonNullable<Json>
          failure_count: number
          id: string
          image_path: string | null
          image_url: string | null
          permanent_failure_count: number
          pruned_token_count: number
          scheduled_by: string | null
          scheduled_for: string | null
          sent_by: string | null
          signed_in_recipients: number
          status: string
          success_count: number
          suspect_failure_count: number
          systemic_suspected: boolean
          title: string
          token_page_count: number | null
          topic_error: string | null
          topic_submitted: boolean | null
          total_tokens: number
          transient_failure_count: number
          url: string | null
        }
        ComputedFields: never
        Insert: {
          anonymous_recipients?: number
          body: string
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          dominant_error_code?: string | null
          error_breakdown?: NonNullable<Json>
          failure_count?: number
          id?: string
          image_path?: string | null
          image_url?: string | null
          permanent_failure_count?: number
          pruned_token_count?: number
          scheduled_by?: string | null
          scheduled_for?: string | null
          sent_by?: string | null
          signed_in_recipients?: number
          status?: string
          success_count?: number
          suspect_failure_count?: number
          systemic_suspected?: boolean
          title: string
          token_page_count?: number | null
          topic_error?: string | null
          topic_submitted?: boolean | null
          total_tokens?: number
          transient_failure_count?: number
          url?: string | null
        }
        Update: {
          anonymous_recipients?: number
          body?: string
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          dominant_error_code?: string | null
          error_breakdown?: NonNullable<Json>
          failure_count?: number
          id?: string
          image_path?: string | null
          image_url?: string | null
          permanent_failure_count?: number
          pruned_token_count?: number
          scheduled_by?: string | null
          scheduled_for?: string | null
          sent_by?: string | null
          signed_in_recipients?: number
          status?: string
          success_count?: number
          suspect_failure_count?: number
          systemic_suspected?: boolean
          title?: string
          token_page_count?: number | null
          topic_error?: string | null
          topic_submitted?: boolean | null
          total_tokens?: number
          transient_failure_count?: number
          url?: string | null
        }
        Relationships: []
      }
      device_tokens: {
        Row: {
          created_at: string
          id: string
          platform: string
          token: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          platform: string
          token: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          platform?: string
          token?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      device_tokens_deleted: {
        Row: {
          broadcast_id: string | null
          deleted_at: string
          id: string
          platform: string | null
          reason: string
          token: string
          token_created_at: string | null
          token_updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          broadcast_id?: string | null
          deleted_at?: string
          id?: string
          platform?: string | null
          reason: string
          token: string
          token_created_at?: string | null
          token_updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          broadcast_id?: string | null
          deleted_at?: string
          id?: string
          platform?: string | null
          reason?: string
          token?: string
          token_created_at?: string | null
          token_updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      drop_countdown_config: {
        Row: {
          enabled: boolean
          headline: string
          hide_at: string
          id: number
          live_message: string
          show_from: string
          starts_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          headline?: string
          hide_at?: string
          id?: number
          live_message?: string
          show_from?: string
          starts_at?: string
          updated_at?: string
        }
        Update: {
          enabled?: boolean
          headline?: string
          hide_at?: string
          id?: number
          live_message?: string
          show_from?: string
          starts_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      edit_items: {
        Row: {
          created_at: string
          edit_id: string
          id: string
          image_url: string | null
          position: number
          price_amount: number | null
          price_currency: string | null
          shopify_handle: string
          shopify_product_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          edit_id: string
          id?: string
          image_url?: string | null
          position?: number
          price_amount?: number | null
          price_currency?: string | null
          shopify_handle: string
          shopify_product_id: string
          title: string
        }
        Update: {
          created_at?: string
          edit_id?: string
          id?: string
          image_url?: string | null
          position?: number
          price_amount?: number | null
          price_currency?: string | null
          shopify_handle?: string
          shopify_product_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "edit_items_edit_id_fkey"
            columns: ["edit_id"]
            isOneToOne: false
            referencedRelation: "edits"
            referencedColumns: ["id"]
          },
        ]
      }
      edits: {
        Row: {
          client_email: string
          client_user_id: string | null
          created_at: string
          id: string
          note: string | null
          sent_at: string | null
          shopper_id: string
          status: Database["public"]["Enums"]["edit_status"]
          title: string
          viewed_at: string | null
        }
        ComputedFields: never
        Insert: {
          client_email: string
          client_user_id?: string | null
          created_at?: string
          id?: string
          note?: string | null
          sent_at?: string | null
          shopper_id: string
          status?: Database["public"]["Enums"]["edit_status"]
          title: string
          viewed_at?: string | null
        }
        Update: {
          client_email?: string
          client_user_id?: string | null
          created_at?: string
          id?: string
          note?: string | null
          sent_at?: string | null
          shopper_id?: string
          status?: Database["public"]["Enums"]["edit_status"]
          title?: string
          viewed_at?: string | null
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      launch_credit_blocked_domains: {
        Row: {
          domain: string
        }
        ComputedFields: never
        Insert: {
          domain: string
        }
        Update: {
          domain?: string
        }
        Relationships: []
      }
      launch_credit_config: {
        Row: {
          amount_gbp: number
          enabled: boolean
          ends_at: string
          id: number
          max_codes: number
          require_verified_email: boolean
          starts_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_gbp?: number
          enabled?: boolean
          ends_at?: string
          id?: number
          max_codes?: number
          require_verified_email?: boolean
          starts_at?: string
          updated_at?: string
        }
        Update: {
          amount_gbp?: number
          enabled?: boolean
          ends_at?: string
          id?: number
          max_codes?: number
          require_verified_email?: boolean
          starts_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          body: string
          client_user_id: string
          created_at: string
          id: string
          read_by_client_at: string | null
          read_by_shopper_at: string | null
          sender_id: string
          shopper_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          client_user_id: string
          created_at?: string
          id?: string
          read_by_client_at?: string | null
          read_by_shopper_at?: string | null
          sender_id: string
          shopper_id: string
        }
        Update: {
          body?: string
          client_user_id?: string
          created_at?: string
          id?: string
          read_by_client_at?: string | null
          read_by_shopper_at?: string | null
          sender_id?: string
          shopper_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name?: string | null
          id: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
        }
        Relationships: []
      }
      saved_search_notifications: {
        Row: {
          id: string
          notified_at: string
          saved_search_id: string
          shopify_product_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          notified_at?: string
          saved_search_id: string
          shopify_product_id: string
          user_id: string
        }
        Update: {
          id?: string
          notified_at?: string
          saved_search_id?: string
          shopify_product_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_search_notifications_saved_search_id_fkey"
            columns: ["saved_search_id"]
            isOneToOne: false
            referencedRelation: "saved_searches"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_searches: {
        Row: {
          active: boolean
          brand: string | null
          created_at: string
          id: string
          keyword: string | null
          max_price: number | null
          product_type: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          brand?: string | null
          created_at?: string
          id?: string
          keyword?: string | null
          max_price?: number | null
          product_type?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          active?: boolean
          brand?: string | null
          created_at?: string
          id?: string
          keyword?: string | null
          max_price?: number | null
          product_type?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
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
      wishlists: {
        Row: {
          created_at: string
          id: string
          shopify_product_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          shopify_product_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          shopify_product_id?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      prune_device_token_archive: {
        Args: { _older_than_days?: number }
        Returns: number
      }
      prune_stale_device_tokens: {
        Args: { _older_than_days?: number }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      retire_device_tokens: {
        Args: { p_broadcast_id?: string; p_reason: string; p_tokens: string[] }
        Returns: {
          archived_count: number
          deleted_count: number
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "shopper" | "client" | "broadcaster"
      edit_status: "draft" | "sent" | "viewed"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin", "shopper", "client", "broadcaster"],
      edit_status: ["draft", "sent", "viewed"],
    },
  },
} as const
