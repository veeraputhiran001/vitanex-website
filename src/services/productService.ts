import { INITIAL_PRODUCTS } from '@/data/products';
import { loadSupabaseClient } from '@/lib/supabaseEnv';
import type { Database } from '@/types/database';
import type { Product } from '@/types/product';

type ProductRow = Database['public']['Tables']['products']['Row'];

function mapProductRow(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    category: row.category,
    image_url: row.image_url,
    specifications: row.specifications ?? {},
    is_active: row.is_active,
    created_at: row.created_at,
  };
}

/**
 * Product catalogue data service.
 * Queries active products from Supabase when configured; otherwise safely
 * falls back to the local schema-aligned dataset.
 */
export async function getActiveProducts(): Promise<Product[]> {
  const supabase = await loadSupabaseClient();
  if (!supabase) {
    return INITIAL_PRODUCTS.filter((item) => item.is_active).map((item) => ({
      ...item,
    }));
  }

  const { data, error } = await supabase
    .from('products')
    .select('id, name, slug, description, category, image_url, specifications, is_active, created_at, updated_at')
    .eq('is_active', true)
    .order('created_at', { ascending: true });

  if (error) {
    throw new Error('Unable to load products from the catalogue right now.');
  }

  return (data ?? []).map(mapProductRow);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = await loadSupabaseClient();
  if (!supabase) {
    const match = INITIAL_PRODUCTS.find((item) => item.is_active && item.slug === slug);
    return match ? { ...match } : null;
  }

  const { data, error } = await supabase
    .from('products')
    .select('id, name, slug, description, category, image_url, specifications, is_active, created_at, updated_at')
    .eq('slug', slug)
    .eq('is_active', true)
    .maybeSingle();

  if (error) {
    throw new Error('Unable to load product details right now.');
  }

  return data ? mapProductRow(data) : null;
}
