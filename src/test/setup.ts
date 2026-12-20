import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// Keep unit tests deterministic regardless of whether a local `.env` exists.
vi.stubEnv('VITE_SUPABASE_URL', '');
vi.stubEnv('VITE_SUPABASE_ANON_KEY', '');

