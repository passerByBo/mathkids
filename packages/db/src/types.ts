import type { Topic } from '@mathkids/core';

/** 手写版 Supabase Database 类型；可选用 `supabase gen types typescript` 自动生成覆盖。 */
export interface Database {
  __InternalSupabase: {
    PostgrestVersion: '12';
  };
  public: {
    Tables: {
      topics: {
        Row: {
          id: Topic;
          title_zh: string;
          emoji: string;
          description: string;
          sort_order: number;
          is_active: boolean;
        };
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [];
      };
      sessions: {
        Row: {
          id: string;
          topic: Topic;
          total_questions: number;
          correct_count: number;
          started_at: string;
          finished_at: string | null;
          client_fp: string | null;
          user_agent: string | null;
        };
        Insert: {
          topic: Topic;
          total_questions?: number;
          client_fp?: string | null;
          user_agent?: string | null;
        };
        Update: {
          correct_count?: number;
          finished_at?: string | null;
        };
        Relationships: [];
      };
      attempts: {
        Row: {
          id: number;
          session_id: string;
          topic: Topic;
          question: unknown;
          user_answer: string | null;
          is_correct: boolean;
          duration_ms: number;
          answered_at: string;
        };
        Insert: {
          session_id: string;
          topic: Topic;
          question: unknown;
          user_answer: string | null;
          is_correct: boolean;
          duration_ms: number;
        };
        Update: Record<string, never>;
        Relationships: [];
      };
    };
    Views: {
      v_daily_stats: {
        Row: {
          day: string;
          topic: Topic;
          total_attempts: number;
          correct_attempts: number;
        };
        Relationships: [];
      };
      v_today_total: {
        Row: { total: number };
        Relationships: [];
      };
    };
    Functions: {
      increment_correct_count: {
        Args: { sid: string };
        Returns: void;
      };
    };
    Enums: {
      topic: Topic;
    };
    CompositeTypes: Record<string, never>;
  };
}
