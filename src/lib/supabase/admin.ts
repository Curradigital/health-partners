import "server-only";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";

import { env } from "@/lib/env";

// Service-role client — bypasses RLS. Server-only (the `server-only` import
// throws a build error if this is ever pulled into a client bundle).
// Use for trusted server-side writes (webhooks, admin tooling), never for
// public-facing form submissions — those should go through the anon client
// in src/lib/supabase/server.ts with an explicit RLS policy instead.
export function createAdminClient() {
  if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error(
      "createAdminClient() requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to be set."
    );
  }

  return createSupabaseClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
