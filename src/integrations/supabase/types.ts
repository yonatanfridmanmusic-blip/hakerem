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
      ai_action_drafts: {
        Row: {
          action_type: string
          approved_at: string | null
          conversation_id: string | null
          created_at: string
          error_message: string | null
          executed_at: string | null
          id: string
          payload: Json
          preview: Json
          project_id: string | null
          school_year_id: string | null
          status: Database["public"]["Enums"]["ai_action_status"]
          updated_at: string
          user_id: string
        }
        Insert: {
          action_type: string
          approved_at?: string | null
          conversation_id?: string | null
          created_at?: string
          error_message?: string | null
          executed_at?: string | null
          id?: string
          payload: Json
          preview: Json
          project_id?: string | null
          school_year_id?: string | null
          status?: Database["public"]["Enums"]["ai_action_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          action_type?: string
          approved_at?: string | null
          conversation_id?: string | null
          created_at?: string
          error_message?: string | null
          executed_at?: string | null
          id?: string
          payload?: Json
          preview?: Json
          project_id?: string | null
          school_year_id?: string | null
          status?: Database["public"]["Enums"]["ai_action_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_action_drafts_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_action_drafts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "ai_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_action_drafts_school_year_id_fkey"
            columns: ["school_year_id"]
            isOneToOne: false
            referencedRelation: "school_years"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_activity_log: {
        Row: {
          action_draft_id: string | null
          action_type: string
          after: Json | null
          before: Json | null
          conversation_id: string | null
          created_at: string
          id: string
          target_id: string | null
          target_table: string
          user_id: string
        }
        Insert: {
          action_draft_id?: string | null
          action_type: string
          after?: Json | null
          before?: Json | null
          conversation_id?: string | null
          created_at?: string
          id?: string
          target_id?: string | null
          target_table: string
          user_id: string
        }
        Update: {
          action_draft_id?: string | null
          action_type?: string
          after?: Json | null
          before?: Json | null
          conversation_id?: string | null
          created_at?: string
          id?: string
          target_id?: string | null
          target_table?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_activity_log_action_draft_id_fkey"
            columns: ["action_draft_id"]
            isOneToOne: false
            referencedRelation: "ai_action_drafts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_activity_log_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_conversations: {
        Row: {
          created_at: string
          id: string
          pending_action: Json | null
          pending_queue: Json | null
          project_id: string | null
          school_year_id: string | null
          source_page: string | null
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          pending_action?: Json | null
          pending_queue?: Json | null
          project_id?: string | null
          school_year_id?: string | null
          source_page?: string | null
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          pending_action?: Json | null
          pending_queue?: Json | null
          project_id?: string | null
          school_year_id?: string | null
          source_page?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_conversations_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "ai_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_conversations_school_year_id_fkey"
            columns: ["school_year_id"]
            isOneToOne: false
            referencedRelation: "school_years"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          metadata: Json | null
          role: string
          user_id: string
        }
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          metadata?: Json | null
          role: string
          user_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_projects: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          school_year_id: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          school_year_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          school_year_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_projects_school_year_id_fkey"
            columns: ["school_year_id"]
            isOneToOne: false
            referencedRelation: "school_years"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_log: {
        Row: {
          action: string
          created_at: string
          id: string
          is_undone: boolean
          new_data: Json | null
          old_data: Json | null
          org_id: string
          record_id: string
          table_name: string
          undone_at: string | null
          undone_by: string | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string
          id?: string
          is_undone?: boolean
          new_data?: Json | null
          old_data?: Json | null
          org_id: string
          record_id: string
          table_name: string
          undone_at?: string | null
          undone_by?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          is_undone?: boolean
          new_data?: Json | null
          old_data?: Json | null
          org_id?: string
          record_id?: string
          table_name?: string
          undone_at?: string | null
          undone_by?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_log_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      budget_activities: {
        Row: {
          budget_category_id: string
          components: Json
          created_at: string
          grade_id: string | null
          id: string
          name: string
          notes: string | null
          order_index: number
          planned_amount: number
          school_year_id: string
          source: string
          target_grade_ids: string[]
          updated_at: string
        }
        Insert: {
          budget_category_id: string
          components?: Json
          created_at?: string
          grade_id?: string | null
          id?: string
          name: string
          notes?: string | null
          order_index?: number
          planned_amount?: number
          school_year_id: string
          source: string
          target_grade_ids?: string[]
          updated_at?: string
        }
        Update: {
          budget_category_id?: string
          components?: Json
          created_at?: string
          grade_id?: string | null
          id?: string
          name?: string
          notes?: string | null
          order_index?: number
          planned_amount?: number
          school_year_id?: string
          source?: string
          target_grade_ids?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "budget_activities_budget_category_id_fkey"
            columns: ["budget_category_id"]
            isOneToOne: false
            referencedRelation: "budget_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "budget_activities_grade_id_fkey"
            columns: ["grade_id"]
            isOneToOne: false
            referencedRelation: "grades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "budget_activities_school_year_id_fkey"
            columns: ["school_year_id"]
            isOneToOne: false
            referencedRelation: "school_years"
            referencedColumns: ["id"]
          },
        ]
      }
      budget_categories: {
        Row: {
          created_at: string
          id: string
          is_flow_through: boolean
          name: string
          notes: string | null
          order_index: number
          origin: string | null
          planned_amount: number
          school_year_id: string
          source: string
          target_grade_ids: string[]
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_flow_through?: boolean
          name: string
          notes?: string | null
          order_index?: number
          origin?: string | null
          planned_amount?: number
          school_year_id: string
          source: string
          target_grade_ids?: string[]
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_flow_through?: boolean
          name?: string
          notes?: string | null
          order_index?: number
          origin?: string | null
          planned_amount?: number
          school_year_id?: string
          source?: string
          target_grade_ids?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "budget_categories_school_year_id_fkey"
            columns: ["school_year_id"]
            isOneToOne: false
            referencedRelation: "school_years"
            referencedColumns: ["id"]
          },
        ]
      }
      edge_assets: {
        Row: {
          chunk_index: number
          data: string
          key: string
        }
        Insert: {
          chunk_index: number
          data: string
          key: string
        }
        Update: {
          chunk_index?: number
          data?: string
          key?: string
        }
        Relationships: []
      }
      expenses: {
        Row: {
          activity_name: string | null
          amount: number
          bank_account: Database["public"]["Enums"]["bank_account"]
          budget_activity_id: string | null
          budget_category_id: string | null
          bus_amount: number | null
          created_at: string
          created_by: string | null
          description: string | null
          expense_date: string
          grade_id: string | null
          id: string
          invoice_number: string | null
          linked_income_id: string | null
          notes: string | null
          parent_section_id: string | null
          payment_method: string | null
          receipt_url: string | null
          school_year_id: string
          source: string
          supplier: string | null
          target_grade_ids: string[]
          updated_at: string
        }
        Insert: {
          activity_name?: string | null
          amount: number
          bank_account: Database["public"]["Enums"]["bank_account"]
          budget_activity_id?: string | null
          budget_category_id?: string | null
          bus_amount?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          expense_date: string
          grade_id?: string | null
          id?: string
          invoice_number?: string | null
          linked_income_id?: string | null
          notes?: string | null
          parent_section_id?: string | null
          payment_method?: string | null
          receipt_url?: string | null
          school_year_id: string
          source: string
          supplier?: string | null
          target_grade_ids?: string[]
          updated_at?: string
        }
        Update: {
          activity_name?: string | null
          amount?: number
          bank_account?: Database["public"]["Enums"]["bank_account"]
          budget_activity_id?: string | null
          budget_category_id?: string | null
          bus_amount?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          expense_date?: string
          grade_id?: string | null
          id?: string
          invoice_number?: string | null
          linked_income_id?: string | null
          notes?: string | null
          parent_section_id?: string | null
          payment_method?: string | null
          receipt_url?: string | null
          school_year_id?: string
          source?: string
          supplier?: string | null
          target_grade_ids?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "expenses_budget_activity_id_fkey"
            columns: ["budget_activity_id"]
            isOneToOne: false
            referencedRelation: "budget_activities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_budget_category_id_fkey"
            columns: ["budget_category_id"]
            isOneToOne: false
            referencedRelation: "budget_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_grade_id_fkey"
            columns: ["grade_id"]
            isOneToOne: false
            referencedRelation: "grades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_linked_income_id_fkey"
            columns: ["linked_income_id"]
            isOneToOne: false
            referencedRelation: "income"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_parent_section_id_fkey"
            columns: ["parent_section_id"]
            isOneToOne: false
            referencedRelation: "parent_sections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_school_year_id_fkey"
            columns: ["school_year_id"]
            isOneToOne: false
            referencedRelation: "school_years"
            referencedColumns: ["id"]
          },
        ]
      }
      grade_section_amounts: {
        Row: {
          actual_collected: number | null
          amount_per_student: number
          created_at: string
          custom_working_budget: number | null
          grade_id: string
          id: string
          notes: string | null
          parent_section_id: string
          school_year_id: string
          updated_at: string
          working_budget_basis: Database["public"]["Enums"]["working_budget_basis"]
        }
        Insert: {
          actual_collected?: number | null
          amount_per_student?: number
          created_at?: string
          custom_working_budget?: number | null
          grade_id: string
          id?: string
          notes?: string | null
          parent_section_id: string
          school_year_id: string
          updated_at?: string
          working_budget_basis?: Database["public"]["Enums"]["working_budget_basis"]
        }
        Update: {
          actual_collected?: number | null
          amount_per_student?: number
          created_at?: string
          custom_working_budget?: number | null
          grade_id?: string
          id?: string
          notes?: string | null
          parent_section_id?: string
          school_year_id?: string
          updated_at?: string
          working_budget_basis?: Database["public"]["Enums"]["working_budget_basis"]
        }
        Relationships: [
          {
            foreignKeyName: "grade_section_amounts_grade_id_fkey"
            columns: ["grade_id"]
            isOneToOne: false
            referencedRelation: "grades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grade_section_amounts_parent_section_id_fkey"
            columns: ["parent_section_id"]
            isOneToOne: false
            referencedRelation: "parent_sections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grade_section_amounts_school_year_id_fkey"
            columns: ["school_year_id"]
            isOneToOne: false
            referencedRelation: "school_years"
            referencedColumns: ["id"]
          },
        ]
      }
      grades: {
        Row: {
          created_at: string
          id: string
          name: string
          order_index: number
          school_year_id: string
          student_count: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          order_index?: number
          school_year_id: string
          student_count?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          order_index?: number
          school_year_id?: string
          student_count?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "grades_school_year_id_fkey"
            columns: ["school_year_id"]
            isOneToOne: false
            referencedRelation: "school_years"
            referencedColumns: ["id"]
          },
        ]
      }
      income: {
        Row: {
          amount: number
          bank_account: Database["public"]["Enums"]["bank_account"]
          budget_category_id: string | null
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          import_id: string | null
          income_date: string
          notes: string | null
          payer: string | null
          payment_method: string | null
          reference_number: string | null
          school_year_id: string
          source: string
          split_group_id: string | null
          updated_at: string
        }
        Insert: {
          amount: number
          bank_account: Database["public"]["Enums"]["bank_account"]
          budget_category_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          import_id?: string | null
          income_date: string
          notes?: string | null
          payer?: string | null
          payment_method?: string | null
          reference_number?: string | null
          school_year_id: string
          source: string
          split_group_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          bank_account?: Database["public"]["Enums"]["bank_account"]
          budget_category_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          import_id?: string | null
          income_date?: string
          notes?: string | null
          payer?: string | null
          payment_method?: string | null
          reference_number?: string | null
          school_year_id?: string
          source?: string
          split_group_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "income_budget_category_id_fkey"
            columns: ["budget_category_id"]
            isOneToOne: false
            referencedRelation: "budget_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "income_school_year_id_fkey"
            columns: ["school_year_id"]
            isOneToOne: false
            referencedRelation: "school_years"
            referencedColumns: ["id"]
          },
        ]
      }
      kesafim_imports: {
        Row: {
          committed_at: string | null
          created_at: string | null
          created_by: string | null
          file_path: string
          id: string
          parsed_payload: Json | null
          report_date: string | null
          report_school_id: string | null
          school_year_id: string
          status: string
        }
        Insert: {
          committed_at?: string | null
          created_at?: string | null
          created_by?: string | null
          file_path: string
          id?: string
          parsed_payload?: Json | null
          report_date?: string | null
          report_school_id?: string | null
          school_year_id: string
          status?: string
        }
        Update: {
          committed_at?: string | null
          created_at?: string | null
          created_by?: string | null
          file_path?: string
          id?: string
          parsed_payload?: Json | null
          report_date?: string | null
          report_school_id?: string | null
          school_year_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "kesafim_imports_school_year_id_fkey"
            columns: ["school_year_id"]
            isOneToOne: false
            referencedRelation: "school_years"
            referencedColumns: ["id"]
          },
        ]
      }
      kesafim_section_map: {
        Row: {
          id: string
          organization_id: string
          parent_section_id: string | null
          report_name_normalized: string
          target_source: string | null
        }
        Insert: {
          id?: string
          organization_id: string
          parent_section_id?: string | null
          report_name_normalized: string
          target_source?: string | null
        }
        Update: {
          id?: string
          organization_id?: string
          parent_section_id?: string | null
          report_name_normalized?: string
          target_source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kesafim_section_map_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kesafim_section_map_parent_section_id_fkey"
            columns: ["parent_section_id"]
            isOneToOne: false
            referencedRelation: "parent_sections"
            referencedColumns: ["id"]
          },
        ]
      }
      license_codes: {
        Row: {
          code: string
          created_at: string | null
          created_by: string | null
          expires_at: string
          id: string
          notes: string | null
          organization_id: string | null
          redeemed_at: string | null
          redeemed_by: string | null
        }
        Insert: {
          code: string
          created_at?: string | null
          created_by?: string | null
          expires_at: string
          id?: string
          notes?: string | null
          organization_id?: string | null
          redeemed_at?: string | null
          redeemed_by?: string | null
        }
        Update: {
          code?: string
          created_at?: string | null
          created_by?: string | null
          expires_at?: string
          id?: string
          notes?: string | null
          organization_id?: string | null
          redeemed_at?: string | null
          redeemed_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "license_codes_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      municipal_refunds: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          description: string
          id: string
          income_id: string | null
          notes: string | null
          received_at: string | null
          school_year_id: string
          status: string
          submitted_date: string
          updated_at: string
        }
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          description: string
          id?: string
          income_id?: string | null
          notes?: string | null
          received_at?: string | null
          school_year_id: string
          status?: string
          submitted_date?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          description?: string
          id?: string
          income_id?: string | null
          notes?: string | null
          received_at?: string | null
          school_year_id?: string
          status?: string
          submitted_date?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "municipal_refunds_income_id_fkey"
            columns: ["income_id"]
            isOneToOne: false
            referencedRelation: "income"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "municipal_refunds_school_year_id_fkey"
            columns: ["school_year_id"]
            isOneToOne: false
            referencedRelation: "school_years"
            referencedColumns: ["id"]
          },
        ]
      }
      org_ai_settings: {
        Row: {
          claude_api_key: string | null
          created_at: string
          org_id: string
          updated_at: string
        }
        Insert: {
          claude_api_key?: string | null
          created_at?: string
          org_id: string
          updated_at?: string
        }
        Update: {
          claude_api_key?: string | null
          created_at?: string
          org_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_ai_settings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      org_budget_sources: {
        Row: {
          bg_color: string
          color: string
          created_at: string
          id: string
          is_default: boolean
          label: string
          order_index: number
          org_id: string
          slug: string
        }
        Insert: {
          bg_color?: string
          color?: string
          created_at?: string
          id?: string
          is_default?: boolean
          label: string
          order_index?: number
          org_id: string
          slug: string
        }
        Update: {
          bg_color?: string
          color?: string
          created_at?: string
          id?: string
          is_default?: boolean
          label?: string
          order_index?: number
          org_id?: string
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_budget_sources_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_members: {
        Row: {
          created_at: string | null
          id: string
          invited_by: string | null
          job_title: string | null
          joined_at: string | null
          organization_id: string
          role: string
          status: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          invited_by?: string | null
          job_title?: string | null
          joined_at?: string | null
          organization_id: string
          role?: string
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          invited_by?: string | null
          job_title?: string | null
          joined_at?: string | null
          organization_id?: string
          role?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          city: string | null
          created_at: string | null
          created_by: string | null
          id: string
          name: string
          plan: string
          plan_expires_at: string | null
          setup_completed_at: string | null
          updated_at: string | null
        }
        Insert: {
          city?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          name: string
          plan?: string
          plan_expires_at?: string | null
          setup_completed_at?: string | null
          updated_at?: string | null
        }
        Update: {
          city?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          name?: string
          plan?: string
          plan_expires_at?: string | null
          setup_completed_at?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      ownership_transfer_requests: {
        Row: {
          created_at: string
          current_owner_user_id: string
          id: string
          org_id: string
          requested_by_name: string
          requested_by_user_id: string
          resolved_at: string | null
          status: string
        }
        Insert: {
          created_at?: string
          current_owner_user_id: string
          id?: string
          org_id: string
          requested_by_name: string
          requested_by_user_id: string
          resolved_at?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          current_owner_user_id?: string
          id?: string
          org_id?: string
          requested_by_name?: string
          requested_by_user_id?: string
          resolved_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "ownership_transfer_requests_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_collections: {
        Row: {
          amount: number
          collection_date: string
          created_at: string
          created_by: string | null
          grade_id: string
          id: string
          import_id: string | null
          notes: string | null
          parent_section_id: string | null
          school_year_id: string
          updated_at: string
        }
        Insert: {
          amount: number
          collection_date?: string
          created_at?: string
          created_by?: string | null
          grade_id: string
          id?: string
          import_id?: string | null
          notes?: string | null
          parent_section_id?: string | null
          school_year_id: string
          updated_at?: string
        }
        Update: {
          amount?: number
          collection_date?: string
          created_at?: string
          created_by?: string | null
          grade_id?: string
          id?: string
          import_id?: string | null
          notes?: string | null
          parent_section_id?: string | null
          school_year_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "parent_collections_grade_id_fkey"
            columns: ["grade_id"]
            isOneToOne: false
            referencedRelation: "grades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_collections_import_id_fkey"
            columns: ["import_id"]
            isOneToOne: false
            referencedRelation: "kesafim_imports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_collections_parent_section_id_fkey"
            columns: ["parent_section_id"]
            isOneToOne: false
            referencedRelation: "parent_sections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_collections_school_year_id_fkey"
            columns: ["school_year_id"]
            isOneToOne: false
            referencedRelation: "school_years"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_refunds: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          grade_id: string
          id: string
          notes: string | null
          parent_section_id: string | null
          reason: string | null
          refund_date: string
          school_year_id: string
          updated_at: string
        }
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          grade_id: string
          id?: string
          notes?: string | null
          parent_section_id?: string | null
          reason?: string | null
          refund_date?: string
          school_year_id: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          grade_id?: string
          id?: string
          notes?: string | null
          parent_section_id?: string | null
          reason?: string | null
          refund_date?: string
          school_year_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "parent_refunds_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_refunds_grade_id_fkey"
            columns: ["grade_id"]
            isOneToOne: false
            referencedRelation: "grades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_refunds_parent_section_id_fkey"
            columns: ["parent_section_id"]
            isOneToOne: false
            referencedRelation: "parent_sections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_refunds_school_year_id_fkey"
            columns: ["school_year_id"]
            isOneToOne: false
            referencedRelation: "school_years"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_sections: {
        Row: {
          created_at: string
          grade_id: string | null
          id: string
          is_active: boolean
          name: string
          order_index: number
          school_year_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          grade_id?: string | null
          id?: string
          is_active?: boolean
          name: string
          order_index?: number
          school_year_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          grade_id?: string | null
          id?: string
          is_active?: boolean
          name?: string
          order_index?: number
          school_year_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "parent_sections_grade_id_fkey"
            columns: ["grade_id"]
            isOneToOne: false
            referencedRelation: "grades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_sections_school_year_id_fkey"
            columns: ["school_year_id"]
            isOneToOne: false
            referencedRelation: "school_years"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          last_seen_version: string | null
          system_role: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          last_seen_version?: string | null
          system_role?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          last_seen_version?: string | null
          system_role?: string
          updated_at?: string
        }
        Relationships: []
      }
      school_years: {
        Row: {
          collection_percentage: number
          created_at: string
          created_by: string | null
          end_date: string
          id: string
          is_active: boolean
          name: string
          organization_id: string | null
          start_date: string
          updated_at: string
        }
        Insert: {
          collection_percentage?: number
          created_at?: string
          created_by?: string | null
          end_date: string
          id?: string
          is_active?: boolean
          name: string
          organization_id?: string | null
          start_date: string
          updated_at?: string
        }
        Update: {
          collection_percentage?: number
          created_at?: string
          created_by?: string | null
          end_date?: string
          id?: string
          is_active?: boolean
          name?: string
          organization_id?: string | null
          start_date?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_years_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      source_budget_plans: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          planned_income: number
          school_year_id: string
          source: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          planned_income?: number
          school_year_id: string
          source: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          planned_income?: number
          school_year_id?: string
          source?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "source_budget_plans_school_year_id_fkey"
            columns: ["school_year_id"]
            isOneToOne: false
            referencedRelation: "school_years"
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
      [_ in never]: never
    }
    Functions: {
      admin_delete_org: { Args: { p_org_id: string }; Returns: undefined }
      admin_set_org_expiry: {
        Args: { p_expires_at: string; p_org_id: string }
        Returns: undefined
      }
      auth_is_super_admin: { Args: never; Returns: boolean }
      auth_org_role_for_year: {
        Args: { p_roles: string[]; p_year_id: string }
        Returns: boolean
      }
      auth_user_org_ids: { Args: never; Returns: string[] }
      auth_user_owned_org_ids: { Args: never; Returns: string[] }
      check_my_org_expired: { Args: never; Returns: boolean }
      create_flow_through_pair: {
        Args: {
          p_amount: number
          p_bank_account: Database["public"]["Enums"]["bank_account"]
          p_budget_category_id?: string
          p_date: string
          p_description?: string
          p_grade_id?: string
          p_payer?: string
          p_source: string
          p_supplier?: string
          p_year_id: string
        }
        Returns: Json
      }
      create_organization: {
        Args: { p_city?: string; p_name: string }
        Returns: Json
      }
      generate_license_code: {
        Args: {
          p_expires_at: string
          p_notes?: string
          p_organization_id: string
        }
        Returns: Json
      }
      get_audit_log: {
        Args: { p_limit?: number }
        Returns: {
          action: string
          created_at: string
          id: string
          is_undone: boolean
          new_data: Json
          old_data: Json
          record_id: string
          table_name: string
          user_id: string
          user_name: string
        }[]
      }
      list_public_organizations: {
        Args: never
        Returns: {
          city: string
          id: string
          name: string
        }[]
      }
      redeem_license_code: { Args: { p_code: string }; Returns: Json }
      undo_audit_entry: { Args: { p_entry_id: string }; Returns: Json }
    }
    Enums: {
      ai_action_status: "draft" | "executed" | "cancelled" | "failed"
      app_role: "admin" | "secretary"
      bank_account: "school" | "parents"
      working_budget_basis: "p85" | "p100" | "actual" | "custom"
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
      ai_action_status: ["draft", "executed", "cancelled", "failed"],
      app_role: ["admin", "secretary"],
      bank_account: ["school", "parents"],
      working_budget_basis: ["p85", "p100", "actual", "custom"],
    },
  },
} as const
