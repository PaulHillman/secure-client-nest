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
      admin_audit_log: {
        Row: {
          action: string
          actor_id: string | null
          archive_id: string | null
          archive_name: string | null
          created_at: string
          details: Json | null
          id: number
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          archive_id?: string | null
          archive_name?: string | null
          created_at?: string
          details?: Json | null
          id?: number
        }
        Update: {
          action?: string
          actor_id?: string | null
          archive_id?: string | null
          archive_name?: string | null
          created_at?: string
          details?: Json | null
          id?: number
        }
        Relationships: []
      }
      archived_company_focus: {
        Row: {
          archive_id: string
          company_name: string | null
          confirmed_at: string | null
          contact_job_title: string | null
          contact_person: string | null
          email: string | null
          employee_count: string | null
          hq_address: string | null
          id: string
          industry: string | null
          team_id: string
          updated_at: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          archive_id: string
          company_name?: string | null
          confirmed_at?: string | null
          contact_job_title?: string | null
          contact_person?: string | null
          email?: string | null
          employee_count?: string | null
          hq_address?: string | null
          id: string
          industry?: string | null
          team_id: string
          updated_at?: string | null
          website?: string | null
        }
        Update: {
          archive_id?: string
          company_name?: string | null
          confirmed_at?: string | null
          contact_job_title?: string | null
          contact_person?: string | null
          email?: string | null
          employee_count?: string | null
          hq_address?: string | null
          id?: string
          industry?: string | null
          team_id?: string
          updated_at?: string | null
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "archived_company_focus_archive_id_fkey"
            columns: ["archive_id"]
            isOneToOne: false
            referencedRelation: "semester_archives"
            referencedColumns: ["id"]
          },
        ]
      }
      archived_file_comments: {
        Row: {
          archive_id: string
          author_id: string
          body: string
          created_at: string | null
          file_id: string
          id: string
          recipient_ids: string[] | null
          related_status: Database["public"]["Enums"]["vault_status"] | null
          team_id: string
          to_entire_team: boolean | null
        }
        ComputedFields: never
        Insert: {
          archive_id: string
          author_id: string
          body: string
          created_at?: string | null
          file_id: string
          id: string
          recipient_ids?: string[] | null
          related_status?: Database["public"]["Enums"]["vault_status"] | null
          team_id: string
          to_entire_team?: boolean | null
        }
        Update: {
          archive_id?: string
          author_id?: string
          body?: string
          created_at?: string | null
          file_id?: string
          id?: string
          recipient_ids?: string[] | null
          related_status?: Database["public"]["Enums"]["vault_status"] | null
          team_id?: string
          to_entire_team?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "archived_file_comments_archive_id_fkey"
            columns: ["archive_id"]
            isOneToOne: false
            referencedRelation: "semester_archives"
            referencedColumns: ["id"]
          },
        ]
      }
      archived_file_tags: {
        Row: {
          archive_id: string
          created_at: string | null
          file_id: string
          id: string
          tag: string
        }
        ComputedFields: never
        Insert: {
          archive_id: string
          created_at?: string | null
          file_id: string
          id: string
          tag: string
        }
        Update: {
          archive_id?: string
          created_at?: string | null
          file_id?: string
          id?: string
          tag?: string
        }
        Relationships: [
          {
            foreignKeyName: "archived_file_tags_archive_id_fkey"
            columns: ["archive_id"]
            isOneToOne: false
            referencedRelation: "semester_archives"
            referencedColumns: ["id"]
          },
        ]
      }
      archived_file_versions: {
        Row: {
          archive_id: string
          archive_storage_path: string
          file_id: string
          file_size: number | null
          id: string
          mime_type: string | null
          storage_path: string
          uploaded_at: string | null
          uploaded_by: string | null
          version_number: number
        }
        ComputedFields: never
        Insert: {
          archive_id: string
          archive_storage_path: string
          file_id: string
          file_size?: number | null
          id: string
          mime_type?: string | null
          storage_path: string
          uploaded_at?: string | null
          uploaded_by?: string | null
          version_number: number
        }
        Update: {
          archive_id?: string
          archive_storage_path?: string
          file_id?: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          storage_path?: string
          uploaded_at?: string | null
          uploaded_by?: string | null
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "archived_file_versions_archive_id_fkey"
            columns: ["archive_id"]
            isOneToOne: false
            referencedRelation: "semester_archives"
            referencedColumns: ["id"]
          },
        ]
      }
      archived_files: {
        Row: {
          archive_id: string
          assigned_to: string | null
          category: string | null
          created_at: string | null
          current_version_id: string | null
          description: string | null
          file_name: string
          id: string
          is_locked: boolean | null
          is_template: boolean | null
          meeting_date: string | null
          meeting_log_id: string | null
          section: string
          status: Database["public"]["Enums"]["vault_status"] | null
          subsection: string
          team_id: string | null
          template_source_id: string | null
          updated_at: string | null
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          archive_id: string
          assigned_to?: string | null
          category?: string | null
          created_at?: string | null
          current_version_id?: string | null
          description?: string | null
          file_name: string
          id: string
          is_locked?: boolean | null
          is_template?: boolean | null
          meeting_date?: string | null
          meeting_log_id?: string | null
          section: string
          status?: Database["public"]["Enums"]["vault_status"] | null
          subsection: string
          team_id?: string | null
          template_source_id?: string | null
          updated_at?: string | null
          uploaded_by?: string | null
        }
        Update: {
          archive_id?: string
          assigned_to?: string | null
          category?: string | null
          created_at?: string | null
          current_version_id?: string | null
          description?: string | null
          file_name?: string
          id?: string
          is_locked?: boolean | null
          is_template?: boolean | null
          meeting_date?: string | null
          meeting_log_id?: string | null
          section?: string
          status?: Database["public"]["Enums"]["vault_status"] | null
          subsection?: string
          team_id?: string | null
          template_source_id?: string | null
          updated_at?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "archived_files_archive_id_fkey"
            columns: ["archive_id"]
            isOneToOne: false
            referencedRelation: "semester_archives"
            referencedColumns: ["id"]
          },
        ]
      }
      archived_group_norms: {
        Row: {
          archive_document_path: string | null
          archive_id: string
          content: Json | null
          document_path: string | null
          id: string
          is_locked: boolean | null
          locked_at: string | null
          team_id: string
          uploaded_at: string | null
          version: number | null
        }
        ComputedFields: never
        Insert: {
          archive_document_path?: string | null
          archive_id: string
          content?: Json | null
          document_path?: string | null
          id: string
          is_locked?: boolean | null
          locked_at?: string | null
          team_id: string
          uploaded_at?: string | null
          version?: number | null
        }
        Update: {
          archive_document_path?: string | null
          archive_id?: string
          content?: Json | null
          document_path?: string | null
          id?: string
          is_locked?: boolean | null
          locked_at?: string | null
          team_id?: string
          uploaded_at?: string | null
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "archived_group_norms_archive_id_fkey"
            columns: ["archive_id"]
            isOneToOne: false
            referencedRelation: "semester_archives"
            referencedColumns: ["id"]
          },
        ]
      }
      archived_group_norms_signatures: {
        Row: {
          archive_id: string
          group_norms_id: string
          id: string
          signed_at: string | null
          user_id: string
          version: number | null
        }
        ComputedFields: never
        Insert: {
          archive_id: string
          group_norms_id: string
          id: string
          signed_at?: string | null
          user_id: string
          version?: number | null
        }
        Update: {
          archive_id?: string
          group_norms_id?: string
          id?: string
          signed_at?: string | null
          user_id?: string
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "archived_group_norms_signatures_archive_id_fkey"
            columns: ["archive_id"]
            isOneToOne: false
            referencedRelation: "semester_archives"
            referencedColumns: ["id"]
          },
        ]
      }
      archived_manager_submissions: {
        Row: {
          admin_notes: string | null
          archive_id: string
          company_name: string | null
          company_website: string | null
          created_at: string | null
          id: string
          industry: string | null
          manager_first_name: string | null
          manager_last_name: string | null
          num_employees: number | null
          status: string | null
          submitted_by: string
          team_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          archive_id: string
          company_name?: string | null
          company_website?: string | null
          created_at?: string | null
          id: string
          industry?: string | null
          manager_first_name?: string | null
          manager_last_name?: string | null
          num_employees?: number | null
          status?: string | null
          submitted_by: string
          team_id: string
          updated_at?: string | null
        }
        Update: {
          admin_notes?: string | null
          archive_id?: string
          company_name?: string | null
          company_website?: string | null
          created_at?: string | null
          id?: string
          industry?: string | null
          manager_first_name?: string | null
          manager_last_name?: string | null
          num_employees?: number | null
          status?: string | null
          submitted_by?: string
          team_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "archived_manager_submissions_archive_id_fkey"
            columns: ["archive_id"]
            isOneToOne: false
            referencedRelation: "semester_archives"
            referencedColumns: ["id"]
          },
        ]
      }
      archived_team_members: {
        Row: {
          archive_id: string
          id: string
          job_title: Database["public"]["Enums"]["team_job"]
          joined_at: string | null
          team_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archive_id: string
          id: string
          job_title: Database["public"]["Enums"]["team_job"]
          joined_at?: string | null
          team_id: string
          user_id: string
        }
        Update: {
          archive_id?: string
          id?: string
          job_title?: Database["public"]["Enums"]["team_job"]
          joined_at?: string | null
          team_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "archived_team_members_archive_id_fkey"
            columns: ["archive_id"]
            isOneToOne: false
            referencedRelation: "semester_archives"
            referencedColumns: ["id"]
          },
        ]
      }
      archived_teams: {
        Row: {
          archive_id: string
          created_at: string | null
          description: string | null
          id: string
          name: string
          section: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          archive_id: string
          created_at?: string | null
          description?: string | null
          id: string
          name: string
          section?: string | null
          updated_at?: string | null
        }
        Update: {
          archive_id?: string
          created_at?: string | null
          description?: string | null
          id?: string
          name?: string
          section?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "archived_teams_archive_id_fkey"
            columns: ["archive_id"]
            isOneToOne: false
            referencedRelation: "semester_archives"
            referencedColumns: ["id"]
          },
        ]
      }
      auth_audit_log: {
        Row: {
          created_at: string
          event: string
          id: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event: string
          id?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          event?: string
          id?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      backlog_items: {
        Row: {
          completed_at: string | null
          created_at: string
          created_by: string | null
          id: string
          notes: string | null
          order_index: number
          priority: Database["public"]["Enums"]["backlog_priority"]
          status: Database["public"]["Enums"]["backlog_status"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          order_index?: number
          priority?: Database["public"]["Enums"]["backlog_priority"]
          status?: Database["public"]["Enums"]["backlog_status"]
          title: string
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          order_index?: number
          priority?: Database["public"]["Enums"]["backlog_priority"]
          status?: Database["public"]["Enums"]["backlog_status"]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      company_focus: {
        Row: {
          company_name: string
          confirmed_at: string | null
          contact_job_title: string
          contact_person: string
          email: string
          employee_count: string | null
          hq_address: string | null
          id: string
          industry: string
          team_id: string
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          company_name: string
          confirmed_at?: string | null
          contact_job_title?: string
          contact_person?: string
          email?: string
          employee_count?: string | null
          hq_address?: string | null
          id?: string
          industry?: string
          team_id: string
          updated_at?: string
          website?: string | null
        }
        Update: {
          company_name?: string
          confirmed_at?: string | null
          contact_job_title?: string
          contact_person?: string
          email?: string
          employee_count?: string | null
          hq_address?: string | null
          id?: string
          industry?: string
          team_id?: string
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_focus_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: true
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      email_log: {
        Row: {
          body_text: string | null
          created_at: string
          error: string | null
          id: string
          recipient: string
          status: string
          subject: string
          template: string
        }
        ComputedFields: never
        Insert: {
          body_text?: string | null
          created_at?: string
          error?: string | null
          id?: string
          recipient: string
          status?: string
          subject: string
          template: string
        }
        Update: {
          body_text?: string | null
          created_at?: string
          error?: string | null
          id?: string
          recipient?: string
          status?: string
          subject?: string
          template?: string
        }
        Relationships: []
      }
      file_audit_log: {
        Row: {
          action: string
          actor_id: string | null
          changed_fields: string[] | null
          created_at: string
          file_id: string | null
          file_name: string | null
          id: number
          new_data: Json | null
          old_data: Json | null
          section: string | null
          subsection: string | null
          team_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          changed_fields?: string[] | null
          created_at?: string
          file_id?: string | null
          file_name?: string | null
          id?: number
          new_data?: Json | null
          old_data?: Json | null
          section?: string | null
          subsection?: string | null
          team_id?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          changed_fields?: string[] | null
          created_at?: string
          file_id?: string | null
          file_name?: string | null
          id?: number
          new_data?: Json | null
          old_data?: Json | null
          section?: string | null
          subsection?: string | null
          team_id?: string | null
        }
        Relationships: []
      }
      file_comments: {
        Row: {
          author_id: string
          body: string
          created_at: string
          file_id: string
          id: string
          recipient_ids: string[]
          related_status: Database["public"]["Enums"]["vault_status"] | null
          team_id: string
          to_entire_team: boolean
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body: string
          created_at?: string
          file_id: string
          id?: string
          recipient_ids?: string[]
          related_status?: Database["public"]["Enums"]["vault_status"] | null
          team_id: string
          to_entire_team?: boolean
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          file_id?: string
          id?: string
          recipient_ids?: string[]
          related_status?: Database["public"]["Enums"]["vault_status"] | null
          team_id?: string
          to_entire_team?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "file_comments_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "file_comments_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      file_tags: {
        Row: {
          created_at: string
          file_id: string
          id: string
          tag: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_id: string
          id?: string
          tag: string
        }
        Update: {
          created_at?: string
          file_id?: string
          id?: string
          tag?: string
        }
        Relationships: [
          {
            foreignKeyName: "file_tags_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "files"
            referencedColumns: ["id"]
          },
        ]
      }
      file_versions: {
        Row: {
          file_id: string
          file_size: number | null
          id: string
          mime_type: string | null
          peer_policy_snapshot: Json | null
          storage_path: string
          uploaded_at: string
          uploaded_by: string
          version_number: number
        }
        ComputedFields: never
        Insert: {
          file_id: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          peer_policy_snapshot?: Json | null
          storage_path: string
          uploaded_at?: string
          uploaded_by: string
          version_number: number
        }
        Update: {
          file_id?: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          peer_policy_snapshot?: Json | null
          storage_path?: string
          uploaded_at?: string
          uploaded_by?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "file_versions_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "files"
            referencedColumns: ["id"]
          },
        ]
      }
      files: {
        Row: {
          assigned_to: string | null
          category: string
          created_at: string
          current_version_id: string | null
          description: string | null
          file_name: string
          id: string
          is_locked: boolean
          is_template: boolean
          meeting_date: string | null
          meeting_log_id: string | null
          section: string
          status: Database["public"]["Enums"]["vault_status"]
          subsection: string
          team_id: string | null
          template_source_id: string | null
          updated_at: string
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          category?: string
          created_at?: string
          current_version_id?: string | null
          description?: string | null
          file_name: string
          id?: string
          is_locked?: boolean
          is_template?: boolean
          meeting_date?: string | null
          meeting_log_id?: string | null
          section?: string
          status?: Database["public"]["Enums"]["vault_status"]
          subsection?: string
          team_id?: string | null
          template_source_id?: string | null
          updated_at?: string
          uploaded_by: string
        }
        Update: {
          assigned_to?: string | null
          category?: string
          created_at?: string
          current_version_id?: string | null
          description?: string | null
          file_name?: string
          id?: string
          is_locked?: boolean
          is_template?: boolean
          meeting_date?: string | null
          meeting_log_id?: string | null
          section?: string
          status?: Database["public"]["Enums"]["vault_status"]
          subsection?: string
          team_id?: string | null
          template_source_id?: string | null
          updated_at?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "files_meeting_log_id_fkey"
            columns: ["meeting_log_id"]
            isOneToOne: false
            referencedRelation: "meeting_logs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "files_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "files_template_source_id_fkey"
            columns: ["template_source_id"]
            isOneToOne: false
            referencedRelation: "files"
            referencedColumns: ["id"]
          },
        ]
      }
      final_project_deduction_flags: {
        Row: {
          created_at: string
          id: string
          note: string | null
          notification_category: string | null
          points_max: number | null
          points_min: number | null
          review_status: string | null
          source_id: string | null
          team_id: string | null
          term_label: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          note?: string | null
          notification_category?: string | null
          points_max?: number | null
          points_min?: number | null
          review_status?: string | null
          source_id?: string | null
          team_id?: string | null
          term_label?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          note?: string | null
          notification_category?: string | null
          points_max?: number | null
          points_min?: number | null
          review_status?: string | null
          source_id?: string | null
          team_id?: string | null
          term_label?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "final_project_deduction_flags_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "final_project_deduction_sources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "final_project_deduction_flags_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "final_project_deduction_flags_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      final_project_deduction_sources: {
        Row: {
          content_type: string | null
          created_at: string
          document_bytes: string | null
          file_name: string | null
          id: string
          source_key: string | null
          term_label: string | null
        }
        ComputedFields: never
        Insert: {
          content_type?: string | null
          created_at?: string
          document_bytes?: string | null
          file_name?: string | null
          id?: string
          source_key?: string | null
          term_label?: string | null
        }
        Update: {
          content_type?: string | null
          created_at?: string
          document_bytes?: string | null
          file_name?: string | null
          id?: string
          source_key?: string | null
          term_label?: string | null
        }
        Relationships: []
      }
      final_video_reviews: {
        Row: {
          created_at: string
          created_by: string | null
          deduction_percent: number
          id: string
          local_status: string | null
          notes: string | null
          partial: boolean
          rubric: NonNullable<Json>
          runtime_seconds: number | null
          source_url: string
          students: NonNullable<Json>
          team_id: string
          term_label: string | null
          updated_at: string
          updated_by: string | null
          verified: boolean
          video_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          deduction_percent?: number
          id?: string
          local_status?: string | null
          notes?: string | null
          partial?: boolean
          rubric?: NonNullable<Json>
          runtime_seconds?: number | null
          source_url: string
          students?: NonNullable<Json>
          team_id: string
          term_label?: string | null
          updated_at?: string
          updated_by?: string | null
          verified?: boolean
          video_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deduction_percent?: number
          id?: string
          local_status?: string | null
          notes?: string | null
          partial?: boolean
          rubric?: NonNullable<Json>
          runtime_seconds?: number | null
          source_url?: string
          students?: NonNullable<Json>
          team_id?: string
          term_label?: string | null
          updated_at?: string
          updated_by?: string | null
          verified?: boolean
          video_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "final_video_reviews_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      group_norms: {
        Row: {
          content: NonNullable<Json>
          document_path: string | null
          flagged_at: string | null
          flagged_for_review: boolean
          id: string
          is_locked: boolean
          locked_at: string | null
          team_id: string
          updated_at: string
          updated_by: string | null
          uploaded_at: string
          vague_flags: NonNullable<Json>
          version: number
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          document_path?: string | null
          flagged_at?: string | null
          flagged_for_review?: boolean
          id?: string
          is_locked?: boolean
          locked_at?: string | null
          team_id: string
          updated_at?: string
          updated_by?: string | null
          uploaded_at?: string
          vague_flags?: NonNullable<Json>
          version?: number
        }
        Update: {
          content?: NonNullable<Json>
          document_path?: string | null
          flagged_at?: string | null
          flagged_for_review?: boolean
          id?: string
          is_locked?: boolean
          locked_at?: string | null
          team_id?: string
          updated_at?: string
          updated_by?: string | null
          uploaded_at?: string
          vague_flags?: NonNullable<Json>
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "group_norms_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: true
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      group_norms_signatures: {
        Row: {
          group_norms_id: string
          id: string
          signed_at: string
          user_id: string
          version: number
        }
        ComputedFields: never
        Insert: {
          group_norms_id: string
          id?: string
          signed_at?: string
          user_id: string
          version?: number
        }
        Update: {
          group_norms_id?: string
          id?: string
          signed_at?: string
          user_id?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "group_norms_signatures_group_norms_id_fkey"
            columns: ["group_norms_id"]
            isOneToOne: false
            referencedRelation: "group_norms"
            referencedColumns: ["id"]
          },
        ]
      }
      group_norms_versions: {
        Row: {
          content: NonNullable<Json>
          created_at: string
          group_norms_id: string
          id: string
          saved_by: string | null
          team_id: string
          version: number
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          created_at?: string
          group_norms_id: string
          id?: string
          saved_by?: string | null
          team_id: string
          version: number
        }
        Update: {
          content?: NonNullable<Json>
          created_at?: string
          group_norms_id?: string
          id?: string
          saved_by?: string | null
          team_id?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "group_norms_versions_group_norms_id_fkey"
            columns: ["group_norms_id"]
            isOneToOne: false
            referencedRelation: "group_norms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_norms_versions_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      health_report_views: {
        Row: {
          clicked_at: string | null
          created_at: string
          file_id: string
          first_shown_at: string | null
          id: string
          last_session_id: string | null
          last_shown_at: string | null
          last_version_id: string | null
          last_viewed_at: string | null
          logins_shown: number
          team_id: string | null
          user_id: string
          view_count: number
        }
        ComputedFields: never
        Insert: {
          clicked_at?: string | null
          created_at?: string
          file_id: string
          first_shown_at?: string | null
          id?: string
          last_session_id?: string | null
          last_shown_at?: string | null
          last_version_id?: string | null
          last_viewed_at?: string | null
          logins_shown?: number
          team_id?: string | null
          user_id: string
          view_count?: number
        }
        Update: {
          clicked_at?: string | null
          created_at?: string
          file_id?: string
          first_shown_at?: string | null
          id?: string
          last_session_id?: string | null
          last_shown_at?: string | null
          last_version_id?: string | null
          last_viewed_at?: string | null
          logins_shown?: number
          team_id?: string | null
          user_id?: string
          view_count?: number
        }
        Relationships: []
      }
      health_review_meeting_exemptions: {
        Row: {
          approved_at: string
          approved_by: string
          excused_count: number
          id: string
          reason: string
          semester_start: string
          team_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string
          approved_by: string
          excused_count: number
          id?: string
          reason: string
          semester_start: string
          team_id: string
        }
        Update: {
          approved_at?: string
          approved_by?: string
          excused_count?: number
          id?: string
          reason?: string
          semester_start?: string
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "health_review_meeting_exemptions_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      health_review_reports: {
        Row: {
          bad_count: number
          created_at: string
          good_count: number
          id: string
          payload: NonNullable<Json>
          run_by: string | null
          scope: string
          scope_label: string
          teams_checked: number
        }
        ComputedFields: never
        Insert: {
          bad_count?: number
          created_at?: string
          good_count?: number
          id?: string
          payload: NonNullable<Json>
          run_by?: string | null
          scope: string
          scope_label: string
          teams_checked?: number
        }
        Update: {
          bad_count?: number
          created_at?: string
          good_count?: number
          id?: string
          payload?: NonNullable<Json>
          run_by?: string | null
          scope?: string
          scope_label?: string
          teams_checked?: number
        }
        Relationships: []
      }
      health_review_rules: {
        Row: {
          activity_window_days: number
          comms_expected_files: number
          comms_grace_weeks: number
          disabled_checks: string[]
          escalate_grade_after: number
          escalate_red_after: number
          id: string
          interview_questions_percent: number
          low_engagement_start: string
          low_engagement_weeks: number
          meeting_red_days: number
          meeting_yellow_days: number
          meetings_start_week: number
          minutes_min_markers: number
          minutes_template_from: string
          operational_rules: NonNullable<Json>
          peer_booking_closed_at: string
          peer_revision_closed_at: string
          research_due: string
          research_required_early: number
          research_required_late: number
          updated_at: string
          updated_by: string | null
          video_final_percent: number
          video_percent: number
        }
        ComputedFields: never
        Insert: {
          activity_window_days?: number
          comms_expected_files?: number
          comms_grace_weeks?: number
          disabled_checks?: string[]
          escalate_grade_after?: number
          escalate_red_after?: number
          id: string
          interview_questions_percent?: number
          low_engagement_start?: string
          low_engagement_weeks?: number
          meeting_red_days?: number
          meeting_yellow_days?: number
          meetings_start_week?: number
          minutes_min_markers?: number
          minutes_template_from?: string
          operational_rules?: NonNullable<Json>
          peer_booking_closed_at?: string
          peer_revision_closed_at?: string
          research_due?: string
          research_required_early?: number
          research_required_late?: number
          updated_at?: string
          updated_by?: string | null
          video_final_percent?: number
          video_percent?: number
        }
        Update: {
          activity_window_days?: number
          comms_expected_files?: number
          comms_grace_weeks?: number
          disabled_checks?: string[]
          escalate_grade_after?: number
          escalate_red_after?: number
          id?: string
          interview_questions_percent?: number
          low_engagement_start?: string
          low_engagement_weeks?: number
          meeting_red_days?: number
          meeting_yellow_days?: number
          meetings_start_week?: number
          minutes_min_markers?: number
          minutes_template_from?: string
          operational_rules?: NonNullable<Json>
          peer_booking_closed_at?: string
          peer_revision_closed_at?: string
          research_due?: string
          research_required_early?: number
          research_required_late?: number
          updated_at?: string
          updated_by?: string | null
          video_final_percent?: number
          video_percent?: number
        }
        Relationships: []
      }
      health_review_scores: {
        Row: {
          bad: number
          created_at: string
          good: number
          id: string
          red: number
          report_id: string
          section: string | null
          team_id: string
          team_label: string
          yellow: number
        }
        ComputedFields: never
        Insert: {
          bad?: number
          created_at?: string
          good?: number
          id?: string
          red?: number
          report_id: string
          section?: string | null
          team_id: string
          team_label: string
          yellow?: number
        }
        Update: {
          bad?: number
          created_at?: string
          good?: number
          id?: string
          red?: number
          report_id?: string
          section?: string | null
          team_id?: string
          team_label?: string
          yellow?: number
        }
        Relationships: [
          {
            foreignKeyName: "health_review_scores_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "health_review_reports"
            referencedColumns: ["id"]
          },
        ]
      }
      health_review_shares: {
        Row: {
          generated_at: string
          id: string
          payload: NonNullable<Json>
          recipient_ids: string[]
          shared_at: string
          shared_by: string | null
          source: string
          team_id: string
          vault_file_id: string | null
          vault_version_id: string | null
        }
        ComputedFields: never
        Insert: {
          generated_at: string
          id?: string
          payload: NonNullable<Json>
          recipient_ids?: string[]
          shared_at?: string
          shared_by?: string | null
          source?: string
          team_id: string
          vault_file_id?: string | null
          vault_version_id?: string | null
        }
        Update: {
          generated_at?: string
          id?: string
          payload?: NonNullable<Json>
          recipient_ids?: string[]
          shared_at?: string
          shared_by?: string | null
          source?: string
          team_id?: string
          vault_file_id?: string | null
          vault_version_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "health_review_shares_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      instructor_file_verifications: {
        Row: {
          file_name: string
          id: string
          note: string | null
          team_id: string
          verified_at: string
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          file_name: string
          id?: string
          note?: string | null
          team_id: string
          verified_at?: string
          verified_by?: string | null
        }
        Update: {
          file_name?: string
          id?: string
          note?: string | null
          team_id?: string
          verified_at?: string
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "instructor_file_verifications_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      manager_submissions: {
        Row: {
          admin_notes: string | null
          company_name: string
          company_website: string
          created_at: string
          id: string
          industry: string
          manager_first_name: string
          manager_last_name: string
          num_employees: number
          status: string
          submitted_by: string
          team_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          company_name: string
          company_website: string
          created_at?: string
          id?: string
          industry: string
          manager_first_name: string
          manager_last_name: string
          num_employees: number
          status?: string
          submitted_by: string
          team_id: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          company_name?: string
          company_website?: string
          created_at?: string
          id?: string
          industry?: string
          manager_first_name?: string
          manager_last_name?: string
          num_employees?: number
          status?: string
          submitted_by?: string
          team_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "manager_submissions_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_logs: {
        Row: {
          as_agreed: boolean
          attendance: NonNullable<Json>
          created_at: string
          deviation_reason: string | null
          id: string
          location: string
          logged_by: string
          meeting_date: string
          meeting_mode: string | null
          meeting_time: string
          minutes_file_id: string | null
          minutes_posted: boolean
          team_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          as_agreed?: boolean
          attendance?: NonNullable<Json>
          created_at?: string
          deviation_reason?: string | null
          id?: string
          location: string
          logged_by: string
          meeting_date: string
          meeting_mode?: string | null
          meeting_time: string
          minutes_file_id?: string | null
          minutes_posted?: boolean
          team_id: string
          updated_at?: string
        }
        Update: {
          as_agreed?: boolean
          attendance?: NonNullable<Json>
          created_at?: string
          deviation_reason?: string | null
          id?: string
          location?: string
          logged_by?: string
          meeting_date?: string
          meeting_mode?: string | null
          meeting_time?: string
          minutes_file_id?: string | null
          minutes_posted?: boolean
          team_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_logs_minutes_file_id_fkey"
            columns: ["minutes_file_id"]
            isOneToOne: false
            referencedRelation: "files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "meeting_logs_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          actor_id: string | null
          comment_id: string | null
          created_at: string
          file_id: string | null
          id: string
          kind: string
          message: string
          read: boolean
          team_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          comment_id?: string | null
          created_at?: string
          file_id?: string | null
          id?: string
          kind?: string
          message: string
          read?: boolean
          team_id?: string | null
          user_id: string
        }
        Update: {
          actor_id?: string | null
          comment_id?: string | null
          created_at?: string
          file_id?: string | null
          id?: string
          kind?: string
          message?: string
          read?: boolean
          team_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "file_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      peer_calendar_dispatch: {
        Row: {
          expires_at: string | null
          id: boolean
          token: string | null
        }
        ComputedFields: never
        Insert: {
          expires_at?: string | null
          id?: boolean
          token?: string | null
        }
        Update: {
          expires_at?: string | null
          id?: boolean
          token?: string | null
        }
        Relationships: []
      }
      peer_review_assessments: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          accepted_note: string | null
          assessed_by: string
          attempt: number
          changes: NonNullable<Json>
          concerns: NonNullable<Json>
          created_at: string
          criteria_snapshot: string
          detailed_regrade: Json | null
          discussion_deduction: number
          discussion_held_at: string | null
          discussion_min_score: number
          discussion_note: string | null
          discussion_resolved_at: string | null
          email_body: string
          file_id: string | null
          final_points_adjustment: number
          final_submission: boolean
          id: string
          instructor_email_status: string
          pm_email_status: string
          policy_snapshot: Json | null
          score: number | null
          source_snapshot: Json | null
          status: string
          strengths: NonNullable<Json>
          student_email_status: string
          summary: string
          team_id: string
          user_id: string
          version_id: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          accepted_note?: string | null
          assessed_by: string
          attempt?: number
          changes?: NonNullable<Json>
          concerns?: NonNullable<Json>
          created_at?: string
          criteria_snapshot: string
          detailed_regrade?: Json | null
          discussion_deduction?: number
          discussion_held_at?: string | null
          discussion_min_score?: number
          discussion_note?: string | null
          discussion_resolved_at?: string | null
          email_body: string
          file_id?: string | null
          final_points_adjustment?: number
          final_submission?: boolean
          id?: string
          instructor_email_status?: string
          pm_email_status?: string
          policy_snapshot?: Json | null
          score?: number | null
          source_snapshot?: Json | null
          status?: string
          strengths?: NonNullable<Json>
          student_email_status?: string
          summary?: string
          team_id: string
          user_id: string
          version_id?: string | null
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          accepted_note?: string | null
          assessed_by?: string
          attempt?: number
          changes?: NonNullable<Json>
          concerns?: NonNullable<Json>
          created_at?: string
          criteria_snapshot?: string
          detailed_regrade?: Json | null
          discussion_deduction?: number
          discussion_held_at?: string | null
          discussion_min_score?: number
          discussion_note?: string | null
          discussion_resolved_at?: string | null
          email_body?: string
          file_id?: string | null
          final_points_adjustment?: number
          final_submission?: boolean
          id?: string
          instructor_email_status?: string
          pm_email_status?: string
          policy_snapshot?: Json | null
          score?: number | null
          source_snapshot?: Json | null
          status?: string
          strengths?: NonNullable<Json>
          student_email_status?: string
          summary?: string
          team_id?: string
          user_id?: string
          version_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "peer_review_assessments_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "peer_review_assessments_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "peer_review_assessments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "peer_review_assessments_version_id_fkey"
            columns: ["version_id"]
            isOneToOne: true
            referencedRelation: "file_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      peer_review_criteria: {
        Row: {
          content: string
          id: string
          reminder_month_day: string
          reviewed_at: string | null
          reviewed_year: number | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string
          id?: string
          reminder_month_day?: string
          reviewed_at?: string | null
          reviewed_year?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          content?: string
          id?: string
          reminder_month_day?: string
          reviewed_at?: string | null
          reviewed_year?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      peer_review_final_uploads: {
        Row: {
          authorized_at: string
          authorized_by: string
          consumed_at: string | null
          id: string
          student_id: string
          team_id: string
          version_id: string | null
        }
        ComputedFields: never
        Insert: {
          authorized_at?: string
          authorized_by: string
          consumed_at?: string | null
          id?: string
          student_id: string
          team_id: string
          version_id?: string | null
        }
        Update: {
          authorized_at?: string
          authorized_by?: string
          consumed_at?: string | null
          id?: string
          student_id?: string
          team_id?: string
          version_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "peer_review_final_uploads_authorized_by_fkey"
            columns: ["authorized_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "peer_review_final_uploads_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "peer_review_final_uploads_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "peer_review_final_uploads_version_id_fkey"
            columns: ["version_id"]
            isOneToOne: false
            referencedRelation: "file_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      peer_review_meetings: {
        Row: {
          attempt: number | null
          booking_created_at: string | null
          booking_topic: string | null
          calendly_event_uri: string
          created_at: string
          id: string
          identity_match: string
          scheduled_at: string
          score: number | null
          student_id: string
          team_id: string | null
          zoom_url: string | null
        }
        ComputedFields: never
        Insert: {
          attempt?: number | null
          booking_created_at?: string | null
          booking_topic?: string | null
          calendly_event_uri: string
          created_at?: string
          id?: string
          identity_match?: string
          scheduled_at: string
          score?: number | null
          student_id: string
          team_id?: string | null
          zoom_url?: string | null
        }
        Update: {
          attempt?: number | null
          booking_created_at?: string | null
          booking_topic?: string | null
          calendly_event_uri?: string
          created_at?: string
          id?: string
          identity_match?: string
          scheduled_at?: string
          score?: number | null
          student_id?: string
          team_id?: string | null
          zoom_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "peer_review_meetings_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "peer_review_meetings_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      pm_duties: {
        Row: {
          active: boolean
          created_at: string
          details: string | null
          due_at: string | null
          id: string
          order_index: number
          target_roles: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          details?: string | null
          due_at?: string | null
          id?: string
          order_index?: number
          target_roles?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          details?: string | null
          due_at?: string | null
          id?: string
          order_index?: number
          target_roles?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      pm_duty_completions: {
        Row: {
          completed_at: string
          completed_by: string | null
          created_at: string
          duty_id: string
          id: string
          notes: string | null
          team_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          completed_by?: string | null
          created_at?: string
          duty_id: string
          id?: string
          notes?: string | null
          team_id: string
          updated_at?: string
        }
        Update: {
          completed_at?: string
          completed_by?: string | null
          created_at?: string
          duty_id?: string
          id?: string
          notes?: string | null
          team_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pm_duty_completions_duty_id_fkey"
            columns: ["duty_id"]
            isOneToOne: false
            referencedRelation: "pm_duties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pm_duty_completions_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_reminders: {
        Row: {
          created_at: string
          id: string
          kind: string
          last_sent_at: string
          missing: string[]
          send_count: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind?: string
          last_sent_at?: string
          missing?: string[]
          send_count?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          last_sent_at?: string
          missing?: string[]
          send_count?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string | null
          first_name: string | null
          id: string
          initials: string | null
          is_withdrawn: boolean
          last_name: string | null
          name: string
          phone_number: string | null
          phone_visible: boolean
          section: string | null
          skills_have: string[]
          skills_learn: string[]
          student_id: string | null
          top_skills: string[]
          updated_at: string
          withdrawal_changed_at: string | null
          withdrawal_changed_by: string | null
          work_style: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          first_name?: string | null
          id: string
          initials?: string | null
          is_withdrawn?: boolean
          last_name?: string | null
          name?: string
          phone_number?: string | null
          phone_visible?: boolean
          section?: string | null
          skills_have?: string[]
          skills_learn?: string[]
          student_id?: string | null
          top_skills?: string[]
          updated_at?: string
          withdrawal_changed_at?: string | null
          withdrawal_changed_by?: string | null
          work_style?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          first_name?: string | null
          id?: string
          initials?: string | null
          is_withdrawn?: boolean
          last_name?: string | null
          name?: string
          phone_number?: string | null
          phone_visible?: boolean
          section?: string | null
          skills_have?: string[]
          skills_learn?: string[]
          student_id?: string | null
          top_skills?: string[]
          updated_at?: string
          withdrawal_changed_at?: string | null
          withdrawal_changed_by?: string | null
          work_style?: string | null
        }
        Relationships: []
      }
      project_requirements: {
        Row: {
          active: boolean
          alias: string | null
          created_at: string
          description: string | null
          id: string
          key: string
          module_number: number | null
          order_index: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          alias?: string | null
          created_at?: string
          description?: string | null
          id?: string
          key: string
          module_number?: number | null
          order_index?: number
          title: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          alias?: string | null
          created_at?: string
          description?: string | null
          id?: string
          key?: string
          module_number?: number | null
          order_index?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      proof_materials: {
        Row: {
          answer_key: string | null
          audio_path: string | null
          extra_instructions: string | null
          proof_key: string
          ready: boolean
          transcript_text: string | null
          updated_at: string
          updated_by: string | null
          zip_path: string | null
        }
        ComputedFields: never
        Insert: {
          answer_key?: string | null
          audio_path?: string | null
          extra_instructions?: string | null
          proof_key: string
          ready?: boolean
          transcript_text?: string | null
          updated_at?: string
          updated_by?: string | null
          zip_path?: string | null
        }
        Update: {
          answer_key?: string | null
          audio_path?: string | null
          extra_instructions?: string | null
          proof_key?: string
          ready?: boolean
          transcript_text?: string | null
          updated_at?: string
          updated_by?: string | null
          zip_path?: string | null
        }
        Relationships: []
      }
      proof_submissions: {
        Row: {
          created_at: string
          feedback: string | null
          feedback_at: string | null
          feedback_status: string
          file_name: string | null
          file_path: string | null
          id: string
          proof_key: string
          response: NonNullable<Json>
          resubmit_count: number
          review_note: string | null
          review_status: string
          reviewed_at: string | null
          reviewed_by: string | null
          role_at_submission: Database["public"]["Enums"]["team_job"] | null
          score: number | null
          submitted_at: string
          team_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          feedback?: string | null
          feedback_at?: string | null
          feedback_status?: string
          file_name?: string | null
          file_path?: string | null
          id?: string
          proof_key: string
          response?: NonNullable<Json>
          resubmit_count?: number
          review_note?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          role_at_submission?: Database["public"]["Enums"]["team_job"] | null
          score?: number | null
          submitted_at?: string
          team_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          feedback?: string | null
          feedback_at?: string | null
          feedback_status?: string
          file_name?: string | null
          file_path?: string | null
          id?: string
          proof_key?: string
          response?: NonNullable<Json>
          resubmit_count?: number
          review_note?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          role_at_submission?: Database["public"]["Enums"]["team_job"] | null
          score?: number | null
          submitted_at?: string
          team_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "proof_submissions_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      requirement_nudges: {
        Row: {
          created_at: string
          id: string
          message: string | null
          requirement_key: string
          sent_by: string
          target_user_id: string
          team_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message?: string | null
          requirement_key: string
          sent_by: string
          target_user_id: string
          team_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string | null
          requirement_key?: string
          sent_by?: string
          target_user_id?: string
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "requirement_nudges_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      requirement_openings: {
        Row: {
          created_at: string
          due_at: string | null
          id: string
          opened_at: string
          opened_by: string | null
          requirement_key: string
          section: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          due_at?: string | null
          id?: string
          opened_at?: string
          opened_by?: string | null
          requirement_key: string
          section: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          due_at?: string | null
          id?: string
          opened_at?: string
          opened_by?: string | null
          requirement_key?: string
          section?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "requirement_openings_requirement_key_fkey"
            columns: ["requirement_key"]
            isOneToOne: false
            referencedRelation: "project_requirements"
            referencedColumns: ["key"]
          },
        ]
      }
      requirement_submissions: {
        Row: {
          answers: NonNullable<Json>
          created_at: string
          id: string
          requirement_key: string
          submit_count: number
          submitted_at: string | null
          submitted_by: string | null
          team_id: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          created_at?: string
          id?: string
          requirement_key: string
          submit_count?: number
          submitted_at?: string | null
          submitted_by?: string | null
          team_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          answers?: NonNullable<Json>
          created_at?: string
          id?: string
          requirement_key?: string
          submit_count?: number
          submitted_at?: string | null
          submitted_by?: string | null
          team_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "requirement_submissions_requirement_key_fkey"
            columns: ["requirement_key"]
            isOneToOne: false
            referencedRelation: "project_requirements"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "requirement_submissions_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      review_rule_history: {
        Row: {
          actor_id: string | null
          after_rules: NonNullable<Json>
          before_rules: Json | null
          effective_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          after_rules: NonNullable<Json>
          before_rules?: Json | null
          effective_at?: string
          id?: string
        }
        Update: {
          actor_id?: string | null
          after_rules?: NonNullable<Json>
          before_rules?: Json | null
          effective_at?: string
          id?: string
        }
        Relationships: []
      }
      role_study_progress: {
        Row: {
          checked: number[]
          role: string
          team_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          checked?: number[]
          role: string
          team_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          checked?: number[]
          role?: string
          team_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "role_study_progress_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      semester_archives: {
        Row: {
          created_at: string
          created_by: string | null
          file_count: number
          id: string
          kind: string
          member_count: number
          name: string
          notes: string | null
          tag_date: string | null
          team_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          file_count?: number
          id?: string
          kind?: string
          member_count?: number
          name: string
          notes?: string | null
          tag_date?: string | null
          team_count?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          file_count?: number
          id?: string
          kind?: string
          member_count?: number
          name?: string
          notes?: string | null
          tag_date?: string | null
          team_count?: number
        }
        Relationships: []
      }
      semester_schedule: {
        Row: {
          end_date: string | null
          id: boolean
          profile_reminders_end: string | null
          profile_reminders_start: string | null
          start_date: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          end_date?: string | null
          id?: boolean
          profile_reminders_end?: string | null
          profile_reminders_start?: string | null
          start_date?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          end_date?: string | null
          id?: boolean
          profile_reminders_end?: string | null
          profile_reminders_start?: string | null
          start_date?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      student_availability: {
        Row: {
          busy_slots: string[]
          created_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          busy_slots?: string[]
          created_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          busy_slots?: string[]
          created_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      team_meeting_agreements: {
        Row: {
          agreement_text: string | null
          agreement_version: string | null
          full_name: string | null
          id: string
          initials: string
          proposal_id: string
          responded_at: string
          status: string
          team_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agreement_text?: string | null
          agreement_version?: string | null
          full_name?: string | null
          id?: string
          initials: string
          proposal_id: string
          responded_at?: string
          status: string
          team_id: string
          user_id: string
        }
        Update: {
          agreement_text?: string | null
          agreement_version?: string | null
          full_name?: string | null
          id?: string
          initials?: string
          proposal_id?: string
          responded_at?: string
          status?: string
          team_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_meeting_agreements_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "team_meeting_proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_meeting_agreements_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_meeting_proposals: {
        Row: {
          created_at: string
          day_of_week: number
          id: string
          location: string | null
          meeting_mode: string | null
          meeting_time: string
          mode_choice_1: string | null
          mode_choice_2: string | null
          mode_choice_3: string | null
          proposed_by: string
          team_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_of_week: number
          id?: string
          location?: string | null
          meeting_mode?: string | null
          meeting_time: string
          mode_choice_1?: string | null
          mode_choice_2?: string | null
          mode_choice_3?: string | null
          proposed_by: string
          team_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          day_of_week?: number
          id?: string
          location?: string | null
          meeting_mode?: string | null
          meeting_time?: string
          mode_choice_1?: string | null
          mode_choice_2?: string | null
          mode_choice_3?: string | null
          proposed_by?: string
          team_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_meeting_proposals_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: true
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_members: {
        Row: {
          id: string
          job_title: Database["public"]["Enums"]["team_job"]
          joined_at: string
          team_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          job_title?: Database["public"]["Enums"]["team_job"]
          joined_at?: string
          team_id: string
          user_id: string
        }
        Update: {
          id?: string
          job_title?: Database["public"]["Enums"]["team_job"]
          joined_at?: string
          team_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_members_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_requirement_status: {
        Row: {
          created_at: string
          decided_at: string | null
          decided_by: string | null
          id: string
          owner_id: string | null
          requirement_key: string
          revision_note: string | null
          status: Database["public"]["Enums"]["readiness_status"]
          submitted_at: string | null
          team_id: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          owner_id?: string | null
          requirement_key: string
          revision_note?: string | null
          status?: Database["public"]["Enums"]["readiness_status"]
          submitted_at?: string | null
          team_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          owner_id?: string | null
          requirement_key?: string
          revision_note?: string | null
          status?: Database["public"]["Enums"]["readiness_status"]
          submitted_at?: string | null
          team_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_requirement_status_requirement_key_fkey"
            columns: ["requirement_key"]
            isOneToOne: false
            referencedRelation: "project_requirements"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "team_requirement_status_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      teams: {
        Row: {
          created_at: string
          description: string | null
          display_name: string | null
          id: string
          is_test: boolean
          name: string
          section: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_name?: string | null
          id?: string
          is_test?: boolean
          name: string
          section?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_name?: string | null
          id?: string
          is_test?: boolean
          name?: string
          section?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      template_distribution_checks: {
        Row: {
          checked_at: string
          id: number
          payload: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          checked_at?: string
          id?: never
          payload: NonNullable<Json>
        }
        Update: {
          checked_at?: string
          id?: never
          payload?: NonNullable<Json>
        }
        Relationships: []
      }
      usage_events: {
        Row: {
          created_at: string
          duration_ms: number | null
          event: string
          id: number
          label: string | null
          path: string | null
          role: string | null
          team_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_ms?: number | null
          event: string
          id?: never
          label?: string | null
          path?: string | null
          role?: string | null
          team_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          duration_ms?: number | null
          event?: string
          id?: never
          label?: string | null
          path?: string | null
          role?: string | null
          team_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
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
      admin_student_access_report: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          last_login_at: string
          last_visit_at: string
          recent_logins: string[]
          recent_visits: string[]
          roles: string[]
          section: string
          student_name: string
          teams: string
          user_id: string
        }[]
      }
      admin_student_login_report: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          last_login_at: string
          recent_logins: string[]
          roles: string[]
          section: string
          student_name: string
          teams: string
          user_id: string
        }[]
      }
      admin_template_distribution_status: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      auth_activity_since: {
        Args: { _since: string }
        Returns: {
          active_at: string
          user_id: string
        }[]
      }
      check_template_distribution: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      delete_vault_file: { Args: { _file_id: string }; Returns: string[] }
      dispatch_peer_calendar_validation: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_team_member: {
        Args: { _team_id: string; _user_id: string }
        Returns: boolean
      }
      is_team_pm: {
        Args: { _team_id: string; _user_id: string }
        Returns: boolean
      }
      set_student_withdrawal: {
        Args: { _student_id: string; _withdrawn: boolean }
        Returns: undefined
      }
      shares_team: { Args: { _a: string; _b: string }; Returns: boolean }
      student_health_report_history: {
        Args: { _student_id?: string }
        Returns: {
          bad: number
          fair: number
          generated_at: string
          good: number
          id: string
          shared_at: string
          team_id: string
          team_label: string
          vault_file_id: string
          vault_version_id: string
        }[]
      }
      template_distribution_status: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "student"
      backlog_priority: "low" | "medium" | "high"
      backlog_status: "todo" | "in_progress" | "done" | "shelved"
      readiness_status:
        | "not_started"
        | "in_progress"
        | "submitted"
        | "needs_revision"
        | "approved"
      team_job:
        | "PM"
        | "Communication Specialist"
        | "Video Specialist"
        | "Company Liaison"
        | "Researcher"
        | "Unassigned"
        | "Client Vault & Tech Administrator"
      vault_status:
        | "Submitted"
        | "Awaiting Review"
        | "Reviewed"
        | "Needs Revision"
        | "Resolved"
        | "Missing"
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
      app_role: ["admin", "student"],
      backlog_priority: ["low", "medium", "high"],
      backlog_status: ["todo", "in_progress", "done", "shelved"],
      readiness_status: [
        "not_started",
        "in_progress",
        "submitted",
        "needs_revision",
        "approved",
      ],
      team_job: [
        "PM",
        "Communication Specialist",
        "Video Specialist",
        "Company Liaison",
        "Researcher",
        "Unassigned",
        "Client Vault & Tech Administrator",
      ],
      vault_status: [
        "Submitted",
        "Awaiting Review",
        "Reviewed",
        "Needs Revision",
        "Resolved",
        "Missing",
      ],
    },
  },
} as const
