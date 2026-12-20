import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

/**
 * Zero-dependency check so initial mobile bundles do not eagerly pull in
 * `@supabase/supabase-js` until a configured service call actually runs.
 */
export const isSupabaseConfigured: boolean = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('your-project-ref.supabase.co') &&
    !supabaseAnonKey.includes('your-supabase-anon-key'),
);

export function getSupabaseEnv(): { url: string; anonKey: string } | null {
  if (!isSupabaseConfigured || !supabaseUrl || !supabaseAnonKey) {
    return null;
  }
  return { url: supabaseUrl, anonKey: supabaseAnonKey };
}

/**
 * Lazily loads the browser Supabase client chunk when configured.
 * Returns null in unconfigured preview/test environments without fetching the SDK.
 */
export async function loadSupabaseClient(): Promise<SupabaseClient<Database> | null> {
  if (!isSupabaseConfigured) {
    return null;
  }
  const { supabase } = await import('@/lib/supabase');
  return supabase;
}
