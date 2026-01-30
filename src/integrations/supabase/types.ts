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
      bridgefast_content: {
        Row: {
          content_type: string
          content_url: string | null
          created_at: string | null
          description: string | null
          duration_minutes: number | null
          id: string
          is_required: boolean | null
          module_id: string
          order_index: number | null
          title: string
        }
        Insert: {
          content_type: string
          content_url?: string | null
          created_at?: string | null
          description?: string | null
          duration_minutes?: number | null
          id?: string
          is_required?: boolean | null
          module_id: string
          order_index?: number | null
          title: string
        }
        Update: {
          content_type?: string
          content_url?: string | null
          created_at?: string | null
          description?: string | null
          duration_minutes?: number | null
          id?: string
          is_required?: boolean | null
          module_id?: string
          order_index?: number | null
          title?: string
        }
        Relationships: []
      }
      bridgefast_modules: {
        Row: {
          behavioral_dimension: string
          content_url: string | null
          created_at: string
          description: string
          duration_hours: number
          id: string
          is_active: boolean
          order_index: number
          title: string
          updated_at: string
        }
        Insert: {
          behavioral_dimension: string
          content_url?: string | null
          created_at?: string
          description: string
          duration_hours: number
          id?: string
          is_active?: boolean
          order_index?: number
          title: string
          updated_at?: string
        }
        Update: {
          behavioral_dimension?: string
          content_url?: string | null
          created_at?: string
          description?: string
          duration_hours?: number
          id?: string
          is_active?: boolean
          order_index?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      bridgefast_progress: {
        Row: {
          candidate_id: string
          completed_at: string | null
          created_at: string
          deadline: string | null
          final_score: number | null
          id: string
          module_id: string
          progress_percent: number
          started_at: string | null
          status: Database["public"]["Enums"]["progress_status"]
          updated_at: string
        }
        Insert: {
          candidate_id: string
          completed_at?: string | null
          created_at?: string
          deadline?: string | null
          final_score?: number | null
          id?: string
          module_id: string
          progress_percent?: number
          started_at?: string | null
          status?: Database["public"]["Enums"]["progress_status"]
          updated_at?: string
        }
        Update: {
          candidate_id?: string
          completed_at?: string | null
          created_at?: string
          deadline?: string | null
          final_score?: number | null
          id?: string
          module_id?: string
          progress_percent?: number
          started_at?: string | null
          status?: Database["public"]["Enums"]["progress_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bridgefast_progress_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bridgefast_progress_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "bridgefast_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      bridgefast_quiz_attempts: {
        Row: {
          answers: Json | null
          attempt_number: number | null
          candidate_id: string
          completed_at: string | null
          created_at: string | null
          id: string
          max_score: number | null
          module_id: string
          passed: boolean | null
          score: number | null
        }
        Insert: {
          answers?: Json | null
          attempt_number?: number | null
          candidate_id: string
          completed_at?: string | null
          created_at?: string | null
          id?: string
          max_score?: number | null
          module_id: string
          passed?: boolean | null
          score?: number | null
        }
        Update: {
          answers?: Json | null
          attempt_number?: number | null
          candidate_id?: string
          completed_at?: string | null
          created_at?: string | null
          id?: string
          max_score?: number | null
          module_id?: string
          passed?: boolean | null
          score?: number | null
        }
        Relationships: []
      }
      bridgefast_quiz_questions: {
        Row: {
          correct_answer: string
          created_at: string | null
          explanation: string | null
          id: string
          module_id: string
          options: Json | null
          order_index: number | null
          points: number | null
          question: string
          question_type: string | null
        }
        Insert: {
          correct_answer: string
          created_at?: string | null
          explanation?: string | null
          id?: string
          module_id: string
          options?: Json | null
          order_index?: number | null
          points?: number | null
          question: string
          question_type?: string | null
        }
        Update: {
          correct_answer?: string
          created_at?: string | null
          explanation?: string | null
          id?: string
          module_id?: string
          options?: Json | null
          order_index?: number | null
          points?: number | null
          question?: string
          question_type?: string | null
        }
        Relationships: []
      }
      candidate_profiles: {
        Row: {
          created_at: string
          current_tier: Database["public"]["Enums"]["readiness_tier"] | null
          education: Json | null
          entry_path: string
          experience_years: number | null
          has_skill_passport: boolean
          has_talentvisa: boolean
          id: string
          is_listed_on_t3x: boolean
          mentor_loops: number
          profile_id: string
          resume_url: string | null
          skills: string[] | null
          updated_at: string
          work_history: Json | null
        }
        Insert: {
          created_at?: string
          current_tier?: Database["public"]["Enums"]["readiness_tier"] | null
          education?: Json | null
          entry_path?: string
          experience_years?: number | null
          has_skill_passport?: boolean
          has_talentvisa?: boolean
          id?: string
          is_listed_on_t3x?: boolean
          mentor_loops?: number
          profile_id: string
          resume_url?: string | null
          skills?: string[] | null
          updated_at?: string
          work_history?: Json | null
        }
        Update: {
          created_at?: string
          current_tier?: Database["public"]["Enums"]["readiness_tier"] | null
          education?: Json | null
          entry_path?: string
          experience_years?: number | null
          has_skill_passport?: boolean
          has_talentvisa?: boolean
          id?: string
          is_listed_on_t3x?: boolean
          mentor_loops?: number
          profile_id?: string
          resume_url?: string | null
          skills?: string[] | null
          updated_at?: string
          work_history?: Json | null
        }
        Relationships: []
      }
      candidate_self_assessments: {
        Row: {
          areas_for_improvement: string[] | null
          behavioral_scores: Json
          candidate_id: string
          completed: boolean | null
          created_at: string | null
          goals: string | null
          id: string
          notes: string | null
          strengths: string[] | null
          updated_at: string | null
        }
        Insert: {
          areas_for_improvement?: string[] | null
          behavioral_scores?: Json
          candidate_id: string
          completed?: boolean | null
          created_at?: string | null
          goals?: string | null
          id?: string
          notes?: string | null
          strengths?: string[] | null
          updated_at?: string | null
        }
        Update: {
          areas_for_improvement?: string[] | null
          behavioral_scores?: Json
          candidate_id?: string
          completed?: boolean | null
          created_at?: string | null
          goals?: string | null
          id?: string
          notes?: string | null
          strengths?: string[] | null
          updated_at?: string | null
        }
        Relationships: []
      }
      conversation_participants: {
        Row: {
          conversation_id: string
          id: string
          is_muted: boolean | null
          joined_at: string | null
          last_read_at: string | null
          user_id: string
        }
        Insert: {
          conversation_id: string
          id?: string
          is_muted?: boolean | null
          joined_at?: string | null
          last_read_at?: string | null
          user_id: string
        }
        Update: {
          conversation_id?: string
          id?: string
          is_muted?: boolean | null
          joined_at?: string | null
          last_read_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_participants_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          created_at: string | null
          id: string
          last_message_at: string | null
          last_message_preview: string | null
          title: string | null
          type: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          last_message_at?: string | null
          last_message_preview?: string | null
          title?: string | null
          type?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          last_message_at?: string | null
          last_message_preview?: string | null
          title?: string | null
          type?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      employer_feedback: {
        Row: {
          behavioral_alignment: Json | null
          candidate_id: string
          comments: string | null
          created_at: string
          employer_id: string
          feedback_type: Database["public"]["Enums"]["feedback_type"]
          hire_date: string
          id: string
          performance_rating: number
          readiness_accuracy: number
          would_hire_again: boolean
        }
        Insert: {
          behavioral_alignment?: Json | null
          candidate_id: string
          comments?: string | null
          created_at?: string
          employer_id: string
          feedback_type: Database["public"]["Enums"]["feedback_type"]
          hire_date: string
          id?: string
          performance_rating: number
          readiness_accuracy: number
          would_hire_again: boolean
        }
        Update: {
          behavioral_alignment?: Json | null
          candidate_id?: string
          comments?: string | null
          created_at?: string
          employer_id?: string
          feedback_type?: Database["public"]["Enums"]["feedback_type"]
          hire_date?: string
          id?: string
          performance_rating?: number
          readiness_accuracy?: number
          would_hire_again?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "employer_feedback_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employer_feedback_employer_id_fkey"
            columns: ["employer_id"]
            isOneToOne: false
            referencedRelation: "employer_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      employer_profiles: {
        Row: {
          company_logo_url: string | null
          company_name: string
          company_size: string | null
          company_website: string | null
          created_at: string
          id: string
          industry: string
          is_verified: boolean
          profile_id: string
          subscription_tier: Database["public"]["Enums"]["subscription_tier"]
          total_connections: number
          total_hires: number
          updated_at: string
        }
        Insert: {
          company_logo_url?: string | null
          company_name: string
          company_size?: string | null
          company_website?: string | null
          created_at?: string
          id?: string
          industry: string
          is_verified?: boolean
          profile_id: string
          subscription_tier?: Database["public"]["Enums"]["subscription_tier"]
          total_connections?: number
          total_hires?: number
          updated_at?: string
        }
        Update: {
          company_logo_url?: string | null
          company_name?: string
          company_size?: string | null
          company_website?: string | null
          created_at?: string
          id?: string
          industry?: string
          is_verified?: boolean
          profile_id?: string
          subscription_tier?: Database["public"]["Enums"]["subscription_tier"]
          total_connections?: number
          total_hires?: number
          updated_at?: string
        }
        Relationships: []
      }
      endorsements: {
        Row: {
          assignment_id: string
          candidate_id: string
          created_at: string
          decision: Database["public"]["Enums"]["endorsement_decision"]
          id: string
          justification: string
          mentor_id: string
          redirect_module_id: string | null
          redirect_to: string | null
        }
        Insert: {
          assignment_id: string
          candidate_id: string
          created_at?: string
          decision: Database["public"]["Enums"]["endorsement_decision"]
          id?: string
          justification: string
          mentor_id: string
          redirect_module_id?: string | null
          redirect_to?: string | null
        }
        Update: {
          assignment_id?: string
          candidate_id?: string
          created_at?: string
          decision?: Database["public"]["Enums"]["endorsement_decision"]
          id?: string
          justification?: string
          mentor_id?: string
          redirect_module_id?: string | null
          redirect_to?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "endorsements_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "mentor_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "endorsements_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "endorsements_mentor_id_fkey"
            columns: ["mentor_id"]
            isOneToOne: false
            referencedRelation: "mentor_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      escrow_transactions: {
        Row: {
          amount: number
          candidate_id: string | null
          created_at: string | null
          employer_id: string
          funded_at: string | null
          id: string
          milestone_id: string | null
          notes: string | null
          payment_credentials: string | null
          payment_method: string | null
          payment_proof_url: string | null
          project_id: string
          refunded_at: string | null
          released_at: string | null
          status: string | null
          verified_at: string | null
          verified_by: string | null
        }
        Insert: {
          amount: number
          candidate_id?: string | null
          created_at?: string | null
          employer_id: string
          funded_at?: string | null
          id?: string
          milestone_id?: string | null
          notes?: string | null
          payment_credentials?: string | null
          payment_method?: string | null
          payment_proof_url?: string | null
          project_id: string
          refunded_at?: string | null
          released_at?: string | null
          status?: string | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          amount?: number
          candidate_id?: string | null
          created_at?: string | null
          employer_id?: string
          funded_at?: string | null
          id?: string
          milestone_id?: string | null
          notes?: string | null
          payment_credentials?: string | null
          payment_method?: string | null
          payment_proof_url?: string | null
          project_id?: string
          refunded_at?: string | null
          released_at?: string | null
          status?: string | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: []
      }
      growth_log_entries: {
        Row: {
          candidate_id: string
          created_at: string
          description: string | null
          event_type: Database["public"]["Enums"]["growth_log_event_type"]
          id: string
          metadata: Json | null
          source_component: string | null
          source_id: string | null
          title: string
        }
        Insert: {
          candidate_id: string
          created_at?: string
          description?: string | null
          event_type: Database["public"]["Enums"]["growth_log_event_type"]
          id?: string
          metadata?: Json | null
          source_component?: string | null
          source_id?: string | null
          title: string
        }
        Update: {
          candidate_id?: string
          created_at?: string
          description?: string | null
          event_type?: Database["public"]["Enums"]["growth_log_event_type"]
          id?: string
          metadata?: Json | null
          source_component?: string | null
          source_id?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "growth_log_entries_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      liveworks_applications: {
        Row: {
          candidate_id: string
          cover_letter: string | null
          created_at: string
          id: string
          project_id: string
          status: string | null
        }
        Insert: {
          candidate_id: string
          cover_letter?: string | null
          created_at?: string
          id?: string
          project_id: string
          status?: string | null
        }
        Update: {
          candidate_id?: string
          cover_letter?: string | null
          created_at?: string
          id?: string
          project_id?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "liveworks_applications_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liveworks_applications_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "liveworks_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      liveworks_milestones: {
        Row: {
          approved_at: string | null
          created_at: string
          description: string | null
          due_date: string | null
          id: string
          order_index: number
          payment_amount: number | null
          payment_credentials: string | null
          payment_method: string | null
          payment_notes: string | null
          payment_proof_url: string | null
          payment_verified_at: string | null
          project_id: string
          status: Database["public"]["Enums"]["milestone_status"]
          submitted_at: string | null
          title: string
          updated_at: string
        }
        Insert: {
          approved_at?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          order_index: number
          payment_amount?: number | null
          payment_credentials?: string | null
          payment_method?: string | null
          payment_notes?: string | null
          payment_proof_url?: string | null
          payment_verified_at?: string | null
          project_id: string
          status?: Database["public"]["Enums"]["milestone_status"]
          submitted_at?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          order_index?: number
          payment_amount?: number | null
          payment_credentials?: string | null
          payment_method?: string | null
          payment_notes?: string | null
          payment_proof_url?: string | null
          payment_verified_at?: string | null
          project_id?: string
          status?: Database["public"]["Enums"]["milestone_status"]
          submitted_at?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "liveworks_milestones_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "liveworks_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      liveworks_projects: {
        Row: {
          budget_max: number | null
          budget_min: number | null
          category: string
          created_at: string
          description: string
          duration_days: number
          employer_id: string
          id: string
          max_candidates: number
          mentor_id: string | null
          selected_candidate_id: string | null
          skill_level: Database["public"]["Enums"]["skill_level"]
          status: Database["public"]["Enums"]["project_status"]
          title: string
          updated_at: string
        }
        Insert: {
          budget_max?: number | null
          budget_min?: number | null
          category: string
          created_at?: string
          description: string
          duration_days: number
          employer_id: string
          id?: string
          max_candidates?: number
          mentor_id?: string | null
          selected_candidate_id?: string | null
          skill_level?: Database["public"]["Enums"]["skill_level"]
          status?: Database["public"]["Enums"]["project_status"]
          title: string
          updated_at?: string
        }
        Update: {
          budget_max?: number | null
          budget_min?: number | null
          category?: string
          created_at?: string
          description?: string
          duration_days?: number
          employer_id?: string
          id?: string
          max_candidates?: number
          mentor_id?: string | null
          selected_candidate_id?: string | null
          skill_level?: Database["public"]["Enums"]["skill_level"]
          status?: Database["public"]["Enums"]["project_status"]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "liveworks_projects_employer_id_fkey"
            columns: ["employer_id"]
            isOneToOne: false
            referencedRelation: "employer_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liveworks_projects_mentor_id_fkey"
            columns: ["mentor_id"]
            isOneToOne: false
            referencedRelation: "mentor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liveworks_projects_selected_candidate_id_fkey"
            columns: ["selected_candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      mentor_assignments: {
        Row: {
          assigned_by: string | null
          candidate_id: string
          created_at: string
          id: string
          loop_number: number
          mentor_id: string
          status: Database["public"]["Enums"]["assignment_status"]
          updated_at: string
        }
        Insert: {
          assigned_by?: string | null
          candidate_id: string
          created_at?: string
          id?: string
          loop_number?: number
          mentor_id: string
          status?: Database["public"]["Enums"]["assignment_status"]
          updated_at?: string
        }
        Update: {
          assigned_by?: string | null
          candidate_id?: string
          created_at?: string
          id?: string
          loop_number?: number
          mentor_id?: string
          status?: Database["public"]["Enums"]["assignment_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "mentor_assignments_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mentor_assignments_mentor_id_fkey"
            columns: ["mentor_id"]
            isOneToOne: false
            referencedRelation: "mentor_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      mentor_availability: {
        Row: {
          created_at: string | null
          day_of_week: number
          end_time: string
          id: string
          is_active: boolean | null
          mentor_id: string
          start_time: string
        }
        Insert: {
          created_at?: string | null
          day_of_week: number
          end_time: string
          id?: string
          is_active?: boolean | null
          mentor_id: string
          start_time: string
        }
        Update: {
          created_at?: string | null
          day_of_week?: number
          end_time?: string
          id?: string
          is_active?: boolean | null
          mentor_id?: string
          start_time?: string
        }
        Relationships: []
      }
      mentor_observations: {
        Row: {
          areas_for_improvement: string[] | null
          assignment_id: string
          behavioral_scores: Json
          candidate_id: string
          created_at: string
          id: string
          is_locked: boolean
          mentor_id: string
          notes: string | null
          session_date: string
          strengths: string[] | null
          updated_at: string
        }
        Insert: {
          areas_for_improvement?: string[] | null
          assignment_id: string
          behavioral_scores?: Json
          candidate_id: string
          created_at?: string
          id?: string
          is_locked?: boolean
          mentor_id: string
          notes?: string | null
          session_date: string
          strengths?: string[] | null
          updated_at?: string
        }
        Update: {
          areas_for_improvement?: string[] | null
          assignment_id?: string
          behavioral_scores?: Json
          candidate_id?: string
          created_at?: string
          id?: string
          is_locked?: boolean
          mentor_id?: string
          notes?: string | null
          session_date?: string
          strengths?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "mentor_observations_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "mentor_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mentor_observations_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mentor_observations_mentor_id_fkey"
            columns: ["mentor_id"]
            isOneToOne: false
            referencedRelation: "mentor_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      mentor_profiles: {
        Row: {
          avg_rating: number | null
          company: string | null
          created_at: string
          current_mentees: number
          id: string
          industry: string
          is_accepting: boolean
          job_title: string | null
          max_mentees: number
          profile_id: string
          specializations: string[] | null
          total_endorsements: number
          total_observations: number
          updated_at: string
          years_experience: number
        }
        Insert: {
          avg_rating?: number | null
          company?: string | null
          created_at?: string
          current_mentees?: number
          id?: string
          industry: string
          is_accepting?: boolean
          job_title?: string | null
          max_mentees?: number
          profile_id: string
          specializations?: string[] | null
          total_endorsements?: number
          total_observations?: number
          updated_at?: string
          years_experience: number
        }
        Update: {
          avg_rating?: number | null
          company?: string | null
          created_at?: string
          current_mentees?: number
          id?: string
          industry?: string
          is_accepting?: boolean
          job_title?: string | null
          max_mentees?: number
          profile_id?: string
          specializations?: string[] | null
          total_endorsements?: number
          total_observations?: number
          updated_at?: string
          years_experience?: number
        }
        Relationships: []
      }
      mentor_sessions: {
        Row: {
          assignment_id: string | null
          cancellation_reason: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          candidate_id: string
          created_at: string | null
          duration_minutes: number | null
          id: string
          meeting_url: string | null
          mentor_id: string
          notes: string | null
          scheduled_at: string
          session_type: string | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          assignment_id?: string | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          candidate_id: string
          created_at?: string | null
          duration_minutes?: number | null
          id?: string
          meeting_url?: string | null
          mentor_id: string
          notes?: string | null
          scheduled_at: string
          session_type?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          assignment_id?: string | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          candidate_id?: string
          created_at?: string | null
          duration_minutes?: number | null
          id?: string
          meeting_url?: string | null
          mentor_id?: string
          notes?: string | null
          scheduled_at?: string
          session_type?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string | null
          file_url: string | null
          id: string
          is_deleted: boolean | null
          is_edited: boolean | null
          message_type: string | null
          metadata: Json | null
          reply_to_id: string | null
          sender_id: string
          updated_at: string | null
        }
        Insert: {
          content: string
          conversation_id: string
          created_at?: string | null
          file_url?: string | null
          id?: string
          is_deleted?: boolean | null
          is_edited?: boolean | null
          message_type?: string | null
          metadata?: Json | null
          reply_to_id?: string | null
          sender_id: string
          updated_at?: string | null
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string | null
          file_url?: string | null
          id?: string
          is_deleted?: boolean | null
          is_edited?: boolean | null
          message_type?: string | null
          metadata?: Json | null
          reply_to_id?: string | null
          sender_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_reply_to_id_fkey"
            columns: ["reply_to_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          action_type: string | null
          action_url: string | null
          created_at: string
          id: string
          is_read: boolean
          message: string
          metadata: Json | null
          priority: string | null
          title: string
          type: string
          user_id: string
        }
        Insert: {
          action_type?: string | null
          action_url?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          message: string
          metadata?: Json | null
          priority?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          action_type?: string | null
          action_url?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          message?: string
          metadata?: Json | null
          priority?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string | null
          email: string
          first_name: string | null
          headline: string | null
          id: string
          is_active: boolean | null
          last_name: string | null
          location: string | null
          onboarding_completed: boolean | null
          role: Database["public"]["Enums"]["user_role"] | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          email: string
          first_name?: string | null
          headline?: string | null
          id: string
          is_active?: boolean | null
          last_name?: string | null
          location?: string | null
          onboarding_completed?: boolean | null
          role?: Database["public"]["Enums"]["user_role"] | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          email?: string
          first_name?: string | null
          headline?: string | null
          id?: string
          is_active?: boolean | null
          last_name?: string | null
          location?: string | null
          onboarding_completed?: boolean | null
          role?: Database["public"]["Enums"]["user_role"] | null
          updated_at?: string | null
        }
        Relationships: []
      }
      session_reminders: {
        Row: {
          id: string
          remind_at: string
          reminder_type: string | null
          sent: boolean | null
          sent_at: string | null
          session_id: string
          user_id: string
        }
        Insert: {
          id?: string
          remind_at: string
          reminder_type?: string | null
          sent?: boolean | null
          sent_at?: string | null
          session_id: string
          user_id: string
        }
        Update: {
          id?: string
          remind_at?: string
          reminder_type?: string | null
          sent?: boolean | null
          sent_at?: string | null
          session_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "session_reminders_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "mentor_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      skill_passports: {
        Row: {
          behavioral_scores: Json
          candidate_id: string
          created_at: string
          expires_at: string | null
          id: string
          is_active: boolean
          issued_at: string
          pdf_url: string | null
          qr_code_url: string | null
          readiness_tier: Database["public"]["Enums"]["readiness_tier"]
          updated_at: string
          verification_code: string
        }
        Insert: {
          behavioral_scores?: Json
          candidate_id: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          issued_at?: string
          pdf_url?: string | null
          qr_code_url?: string | null
          readiness_tier: Database["public"]["Enums"]["readiness_tier"]
          updated_at?: string
          verification_code?: string
        }
        Update: {
          behavioral_scores?: Json
          candidate_id?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          issued_at?: string
          pdf_url?: string | null
          qr_code_url?: string | null
          readiness_tier?: Database["public"]["Enums"]["readiness_tier"]
          updated_at?: string
          verification_code?: string
        }
        Relationships: [
          {
            foreignKeyName: "skill_passports_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: true
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      t3x_connections: {
        Row: {
          candidate_id: string
          created_at: string
          employer_id: string
          expires_at: string
          id: string
          message: string | null
          responded_at: string | null
          status: Database["public"]["Enums"]["connection_status"]
          updated_at: string
        }
        Insert: {
          candidate_id: string
          created_at?: string
          employer_id: string
          expires_at?: string
          id?: string
          message?: string | null
          responded_at?: string | null
          status?: Database["public"]["Enums"]["connection_status"]
          updated_at?: string
        }
        Update: {
          candidate_id?: string
          created_at?: string
          employer_id?: string
          expires_at?: string
          id?: string
          message?: string | null
          responded_at?: string | null
          status?: Database["public"]["Enums"]["connection_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "t3x_connections_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "t3x_connections_employer_id_fkey"
            columns: ["employer_id"]
            isOneToOne: false
            referencedRelation: "employer_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      talentvisa_nominations: {
        Row: {
          candidate_id: string
          created_at: string
          expires_at: string | null
          id: string
          justification: string
          nominating_mentor_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["nomination_status"]
          updated_at: string
        }
        Insert: {
          candidate_id: string
          created_at?: string
          expires_at?: string | null
          id?: string
          justification: string
          nominating_mentor_id: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["nomination_status"]
          updated_at?: string
        }
        Update: {
          candidate_id?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          justification?: string
          nominating_mentor_id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["nomination_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "talentvisa_nominations_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talentvisa_nominations_nominating_mentor_id_fkey"
            columns: ["nominating_mentor_id"]
            isOneToOne: false
            referencedRelation: "mentor_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      training_certificates: {
        Row: {
          candidate_id: string
          certificate_number: string
          created_at: string | null
          expires_at: string | null
          id: string
          issued_at: string | null
          module_id: string
          pdf_url: string | null
          score: number | null
        }
        Insert: {
          candidate_id: string
          certificate_number?: string
          created_at?: string | null
          expires_at?: string | null
          id?: string
          issued_at?: string | null
          module_id: string
          pdf_url?: string | null
          score?: number | null
        }
        Update: {
          candidate_id?: string
          certificate_number?: string
          created_at?: string | null
          expires_at?: string | null
          id?: string
          issued_at?: string | null
          module_id?: string
          pdf_url?: string | null
          score?: number | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_direct_conversation: {
        Args: { p_user1_id: string; p_user2_id: string }
        Returns: string
      }
      get_unread_message_count: { Args: { p_user_id: string }; Returns: number }
      get_unread_notification_count: {
        Args: { p_user_id: string }
        Returns: number
      }
    }
    Enums: {
      assignment_status: "active" | "completed" | "transferred"
      connection_status: "pending" | "accepted" | "declined" | "expired"
      endorsement_decision: "proceed" | "redirect" | "pause"
      entry_path_type: "resume_upload" | "liveworks" | "civic_access"
      feedback_type: "30_day" | "60_day" | "90_day"
      growth_log_event_type:
        | "assessment"
        | "training"
        | "project"
        | "observation"
        | "tier_change"
        | "endorsement"
      milestone_status:
        | "pending"
        | "in_progress"
        | "submitted"
        | "approved"
        | "revision_requested"
      nomination_status: "pending" | "approved" | "rejected"
      progress_status: "not_started" | "in_progress" | "completed" | "failed"
      project_status:
        | "draft"
        | "open"
        | "in_progress"
        | "completed"
        | "cancelled"
      readiness_tier: "tier_1" | "tier_2" | "tier_3"
      skill_level: "beginner" | "intermediate" | "advanced"
      subscription_tier: "standard" | "premium"
      user_role: "candidate" | "mentor" | "employer" | "school_admin" | "admin"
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
      assignment_status: ["active", "completed", "transferred"],
      connection_status: ["pending", "accepted", "declined", "expired"],
      endorsement_decision: ["proceed", "redirect", "pause"],
      entry_path_type: ["resume_upload", "liveworks", "civic_access"],
      feedback_type: ["30_day", "60_day", "90_day"],
      growth_log_event_type: [
        "assessment",
        "training",
        "project",
        "observation",
        "tier_change",
        "endorsement",
      ],
      milestone_status: [
        "pending",
        "in_progress",
        "submitted",
        "approved",
        "revision_requested",
      ],
      nomination_status: ["pending", "approved", "rejected"],
      progress_status: ["not_started", "in_progress", "completed", "failed"],
      project_status: [
        "draft",
        "open",
        "in_progress",
        "completed",
        "cancelled",
      ],
      readiness_tier: ["tier_1", "tier_2", "tier_3"],
      skill_level: ["beginner", "intermediate", "advanced"],
      subscription_tier: ["standard", "premium"],
      user_role: ["candidate", "mentor", "employer", "school_admin", "admin"],
    },
  },
} as const
