import { Suspense } from "react";
import { hasSupabase } from "../../lib/supabase/env";
import { requireAdmin } from "../../lib/supabase/auth";
import AdminShell from "../AdminShell";
import { Notice } from "../_ui";

// Everything inside (panel) needs a signed-in superadmin. The session is read at request time,
// so the whole panel sits inside <Suspense>.
export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<div className="grid min-h-svh place-items-center text-sm text-muted">Loading…</div>}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}

async function Shell({ children }: { children: React.ReactNode }) {
  if (!hasSupabase()) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16">
        <Notice kind="info">Supabase is not connected yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (and SUPABASE_SERVICE_ROLE_KEY) to .env.local, run supabase/schema.sql, then restart the dev server.</Notice>
      </div>
    );
  }
  const { user } = await requireAdmin();
  return <AdminShell email={user.email ?? "admin"}>{children}</AdminShell>;
}
