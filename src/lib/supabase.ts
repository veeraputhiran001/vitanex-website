import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { getSupabaseEnv, isSupabaseConfigured } from '@/lib/supabaseEnv';
import type { Database } from '@/types/database';

export { isSupabaseConfigured };

const env = getSupabaseEnv();

/**
 * Public browser Supabase client.
 * Uses ONLY the publishable/anon key — never the service-role key.
 */
export const supabase: SupabaseClient<Database> | null = env
  ? createClient<Database>(env.url, env.anonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;
