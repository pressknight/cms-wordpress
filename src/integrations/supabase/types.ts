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
      blog_activity_logs: {
        Row: {
          ai_model: string | null
          ai_provider: string | null
          api_status: number | null
          article_id: string | null
          created_at: string
          duration_ms: number | null
          error_message: string | null
          event_type: string
          id: string
          input_tokens: number | null
          job_id: string | null
          metadata: NonNullable<Json>
          occurred_at: string
          output_tokens: number | null
          retry_number: number
          stage: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          ai_model?: string | null
          ai_provider?: string | null
          api_status?: number | null
          article_id?: string | null
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          event_type: string
          id?: string
          input_tokens?: number | null
          job_id?: string | null
          metadata?: NonNullable<Json>
          occurred_at?: string
          output_tokens?: number | null
          retry_number?: number
          stage?: string | null
          status?: string
        }
        Update: {
          ai_model?: string | null
          ai_provider?: string | null
          api_status?: number | null
          article_id?: string | null
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          event_type?: string
          id?: string
          input_tokens?: number | null
          job_id?: string | null
          metadata?: NonNullable<Json>
          occurred_at?: string
          output_tokens?: number | null
          retry_number?: number
          stage?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "blog_activity_logs_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_activity_logs_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "blog_automation_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_automation_jobs: {
        Row: {
          article_id: string | null
          attempt_number: number
          created_at: string
          current_stage: string
          failure_history: NonNullable<Json>
          finished_at: string | null
          id: string
          idempotency_key: string
          job_type: string
          last_error: string | null
          lock_expires_at: string | null
          next_retry_at: string | null
          payload: NonNullable<Json>
          retry_count: number
          scheduled_for: string
          scheduled_slot: string
          started_at: string | null
          status: string
          topic_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          article_id?: string | null
          attempt_number?: number
          created_at?: string
          current_stage?: string
          failure_history?: NonNullable<Json>
          finished_at?: string | null
          id?: string
          idempotency_key: string
          job_type: string
          last_error?: string | null
          lock_expires_at?: string | null
          next_retry_at?: string | null
          payload?: NonNullable<Json>
          retry_count?: number
          scheduled_for: string
          scheduled_slot: string
          started_at?: string | null
          status?: string
          topic_id?: string | null
          updated_at?: string
        }
        Update: {
          article_id?: string | null
          attempt_number?: number
          created_at?: string
          current_stage?: string
          failure_history?: NonNullable<Json>
          finished_at?: string | null
          id?: string
          idempotency_key?: string
          job_type?: string
          last_error?: string | null
          lock_expires_at?: string | null
          next_retry_at?: string | null
          payload?: NonNullable<Json>
          retry_count?: number
          scheduled_for?: string
          scheduled_slot?: string
          started_at?: string | null
          status?: string
          topic_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "blog_automation_jobs_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_automation_jobs_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "blog_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_automation_settings: {
        Row: {
          automation_enabled: boolean
          created_at: string
          first_publish_time: string
          gemini_model: string
          id: number
          last_failure_at: string | null
          last_success_at: string | null
          max_retries: number
          pause_reason: string | null
          paused: boolean
          retry_interval_minutes: number
          second_publish_time: string
          timezone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          automation_enabled?: boolean
          created_at?: string
          first_publish_time?: string
          gemini_model?: string
          id?: number
          last_failure_at?: string | null
          last_success_at?: string | null
          max_retries?: number
          pause_reason?: string | null
          paused?: boolean
          retry_interval_minutes?: number
          second_publish_time?: string
          timezone?: string
          updated_at?: string
        }
        Update: {
          automation_enabled?: boolean
          created_at?: string
          first_publish_time?: string
          gemini_model?: string
          id?: number
          last_failure_at?: string | null
          last_success_at?: string | null
          max_retries?: number
          pause_reason?: string | null
          paused?: boolean
          retry_interval_minutes?: number
          second_publish_time?: string
          timezone?: string
          updated_at?: string
        }
        Relationships: []
      }
      blog_categories: {
        Row: {
          created_at: string
          description: string | null
          display_order: number
          id: string
          name: string
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          name: string
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          name?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      blog_topics: {
        Row: {
          article_id: string | null
          category_slug: string
          created_at: string
          id: string
          research_notes: string | null
          research_status: string
          search_intent: string
          source_references: NonNullable<Json>
          topic: string
          topic_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          article_id?: string | null
          category_slug: string
          created_at?: string
          id?: string
          research_notes?: string | null
          research_status?: string
          search_intent: string
          source_references?: NonNullable<Json>
          topic: string
          topic_key: string
          updated_at?: string
        }
        Update: {
          article_id?: string | null
          category_slug?: string
          created_at?: string
          id?: string
          research_notes?: string | null
          research_status?: string
          search_intent?: string
          source_references?: NonNullable<Json>
          topic?: string
          topic_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "blog_topics_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_topics_category_slug_fkey"
            columns: ["category_slug"]
            isOneToOne: false
            referencedRelation: "blog_categories"
            referencedColumns: ["slug"]
          },
        ]
      }
      case_studies: {
        Row: {
          client: string | null
          created_at: string
          display_order: number
          gallery: NonNullable<Json>
          hero_image_url: string | null
          id: string
          industry: string | null
          metrics: NonNullable<Json>
          og_image_url: string | null
          outcome: string | null
          problem: string | null
          project_id: string | null
          project_url: string | null
          published: boolean
          seo_description: string | null
          seo_title: string | null
          slug: string
          solution: string | null
          summary: string | null
          technologies: string | null
          title: string
          updated_at: string
          year: string | null
        }
        ComputedFields: never
        Insert: {
          client?: string | null
          created_at?: string
          display_order?: number
          gallery?: NonNullable<Json>
          hero_image_url?: string | null
          id?: string
          industry?: string | null
          metrics?: NonNullable<Json>
          og_image_url?: string | null
          outcome?: string | null
          problem?: string | null
          project_id?: string | null
          project_url?: string | null
          published?: boolean
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          solution?: string | null
          summary?: string | null
          technologies?: string | null
          title: string
          updated_at?: string
          year?: string | null
        }
        Update: {
          client?: string | null
          created_at?: string
          display_order?: number
          gallery?: NonNullable<Json>
          hero_image_url?: string | null
          id?: string
          industry?: string | null
          metrics?: NonNullable<Json>
          og_image_url?: string | null
          outcome?: string | null
          problem?: string | null
          project_id?: string | null
          project_url?: string | null
          published?: boolean
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          solution?: string | null
          summary?: string | null
          technologies?: string | null
          title?: string
          updated_at?: string
          year?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "case_studies_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      cta_blocks: {
        Row: {
          created_at: string
          description: string | null
          display_order: number
          eyebrow: string | null
          heading_1: string
          heading_2: string | null
          id: string
          key: string
          primary_href: string | null
          primary_label: string | null
          secondary_href: string | null
          secondary_label: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number
          eyebrow?: string | null
          heading_1?: string
          heading_2?: string | null
          id?: string
          key: string
          primary_href?: string | null
          primary_label?: string | null
          secondary_href?: string | null
          secondary_label?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number
          eyebrow?: string | null
          heading_1?: string
          heading_2?: string | null
          id?: string
          key?: string
          primary_href?: string | null
          primary_label?: string | null
          secondary_href?: string | null
          secondary_label?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      footer_links: {
        Row: {
          category: string
          created_at: string
          display_order: number
          id: string
          label: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          display_order?: number
          id?: string
          label: string
          updated_at?: string
          url?: string
        }
        Update: {
          category?: string
          created_at?: string
          display_order?: number
          id?: string
          label?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          business_name: string | null
          created_at: string
          email: string
          id: string
          message: string
          name: string
          notes: string | null
          project_type: string | null
          source: string | null
          status: Database["public"]["Enums"]["lead_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          business_name?: string | null
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          notes?: string | null
          project_type?: string | null
          source?: string | null
          status?: Database["public"]["Enums"]["lead_status"]
          updated_at?: string
        }
        Update: {
          business_name?: string | null
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          notes?: string | null
          project_type?: string | null
          source?: string | null
          status?: Database["public"]["Enums"]["lead_status"]
          updated_at?: string
        }
        Relationships: []
      }
      posts: {
        Row: {
          ai_generated: boolean
          author_image_url: string | null
          author_name: string | null
          author_role: string | null
          canonical_url: string | null
          category_slug: string | null
          content: string
          cover_image_url: string | null
          created_at: string
          display_order: number
          excerpt: string | null
          id: string
          og_image_url: string | null
          primary_keyword: string | null
          published: boolean
          published_at: string | null
          reading_minutes: number
          search_intent: string | null
          secondary_keywords: string[]
          seo_description: string | null
          seo_title: string | null
          slug: string
          source_references: NonNullable<Json>
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_generated?: boolean
          author_image_url?: string | null
          author_name?: string | null
          author_role?: string | null
          canonical_url?: string | null
          category_slug?: string | null
          content?: string
          cover_image_url?: string | null
          created_at?: string
          display_order?: number
          excerpt?: string | null
          id?: string
          og_image_url?: string | null
          primary_keyword?: string | null
          published?: boolean
          published_at?: string | null
          reading_minutes?: number
          search_intent?: string | null
          secondary_keywords?: string[]
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          source_references?: NonNullable<Json>
          title: string
          updated_at?: string
        }
        Update: {
          ai_generated?: boolean
          author_image_url?: string | null
          author_name?: string | null
          author_role?: string | null
          canonical_url?: string | null
          category_slug?: string | null
          content?: string
          cover_image_url?: string | null
          created_at?: string
          display_order?: number
          excerpt?: string | null
          id?: string
          og_image_url?: string | null
          primary_keyword?: string | null
          published?: boolean
          published_at?: string | null
          reading_minutes?: number
          search_intent?: string | null
          secondary_keywords?: string[]
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          source_references?: NonNullable<Json>
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      process_steps: {
        Row: {
          created_at: string
          description: string
          display_order: number
          id: string
          step_number: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          display_order?: number
          id?: string
          step_number: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          display_order?: number
          id?: string
          step_number?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      projects: {
        Row: {
          category: string
          created_at: string
          description: string | null
          display_order: number
          id: string
          image_url: string | null
          project_url: string | null
          slug: string | null
          title: string
          updated_at: string
          year: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          image_url?: string | null
          project_url?: string | null
          slug?: string | null
          title: string
          updated_at?: string
          year?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          image_url?: string | null
          project_url?: string | null
          slug?: string | null
          title?: string
          updated_at?: string
          year?: string | null
        }
        Relationships: []
      }
      services: {
        Row: {
          created_at: string
          description: string
          display_order: number
          icon: string
          id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          display_order?: number
          icon?: string
          id?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          display_order?: number
          icon?: string
          id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      social_links: {
        Row: {
          created_at: string
          display_order: number
          icon: string
          id: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          icon: string
          id?: string
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          display_order?: number
          icon?: string
          id?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      stats: {
        Row: {
          created_at: string
          display_order: number
          id: string
          label: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          label: string
          updated_at?: string
          value: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          label?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      team_members: {
        Row: {
          bio: string | null
          created_at: string
          display_order: number
          expertise: string | null
          id: string
          image_url: string | null
          name: string
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          created_at?: string
          display_order?: number
          expertise?: string | null
          id?: string
          image_url?: string | null
          name: string
          role: string
          updated_at?: string
        }
        Update: {
          bio?: string | null
          created_at?: string
          display_order?: number
          expertise?: string | null
          id?: string
          image_url?: string | null
          name?: string
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          client_name: string
          company: string | null
          created_at: string
          display_order: number
          id: string
          image_url: string | null
          rating: number
          review: string
          role: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_name: string
          company?: string | null
          created_at?: string
          display_order?: number
          id?: string
          image_url?: string | null
          rating?: number
          review: string
          role?: string | null
          updated_at?: string
        }
        Update: {
          client_name?: string
          company?: string | null
          created_at?: string
          display_order?: number
          id?: string
          image_url?: string | null
          rating?: number
          review?: string
          role?: string | null
          updated_at?: string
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
          role?: Database["public"]["Enums"]["app_role"]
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
      why_us: {
        Row: {
          created_at: string
          description: string
          display_order: number
          icon: string
          id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          display_order?: number
          icon?: string
          id?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          display_order?: number
          icon?: string
          id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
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
      lead_status: "new" | "contacted" | "qualified" | "won" | "lost"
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
      app_role: ["admin", "user"],
      lead_status: ["new", "contacted", "qualified", "won", "lost"],
    },
  },
} as const
