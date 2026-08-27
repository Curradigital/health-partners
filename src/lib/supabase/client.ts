import { createBrowserClient } from "@supabase/ssr";

import { env } from "@/lib/env";

// Anon-key client for use in Client Components.
// Returns null when Supabase hasn't been configured yet (no .env.local) —
// callers must handle that case rather than assume a client exists.
export function createClient() {
  if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return null;
  }

  return createBrowserClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}
