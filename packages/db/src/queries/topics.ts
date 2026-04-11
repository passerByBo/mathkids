import { getClient } from '../client';
import type { Database } from '../types';

export type TopicRow = Database['public']['Tables']['topics']['Row'];

export async function getTopics(): Promise<TopicRow[]> {
  const sb = getClient();
  const { data, error } = await sb
    .from('topics')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return data ?? [];
}
