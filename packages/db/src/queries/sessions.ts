import type { Topic } from '@mathkids/core';
import { getClient } from '../client';
import type { Database } from '../types';

export type SessionRow = Database['public']['Tables']['sessions']['Row'];

export async function createSession(
  topic: Topic,
  opts: { clientFp?: string; userAgent?: string; totalQuestions?: number } = {}
): Promise<SessionRow> {
  const sb = getClient();
  const { data, error } = await sb
    .from('sessions')
    .insert({
      topic,
      total_questions: opts.totalQuestions ?? 10,
      client_fp: opts.clientFp ?? null,
      user_agent: opts.userAgent ?? null
    })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getSession(id: string): Promise<SessionRow | null> {
  const sb = getClient();
  const { data, error } = await sb
    .from('sessions')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (error) throw error;
  return data ?? null;
}

export async function finishSession(id: string): Promise<void> {
  const sb = getClient();
  const { error } = await sb
    .from('sessions')
    .update({ finished_at: new Date().toISOString() })
    .eq('id', id);
  if (error) throw error;
}
