import { getClient } from '../client';
import type { Database } from '../types';

export type DailyStatRow = Database['public']['Views']['v_daily_stats']['Row'];

export async function getTodayTotal(): Promise<number> {
  const sb = getClient();
  const { data, error } = await sb.from('v_today_total').select('total').maybeSingle();
  if (error) return 0;
  return data?.total ?? 0;
}

export async function getDailyStats(): Promise<DailyStatRow[]> {
  const sb = getClient();
  const { data, error } = await sb
    .from('v_daily_stats')
    .select('*')
    .order('day', { ascending: false });
  if (error) throw error;
  return data ?? [];
}
