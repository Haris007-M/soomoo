import "server-only";
import { cache } from "react";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { sessionClient } from "./server";

// The one real admin check. Call it at the top of every admin page and admin server action.
// proxy.ts only does a quick redirect for visitors who are not signed in; it is not security.
// Only a user whose app_metadata.role is "superadmin" passes. app_metadata can be set only
// from the Supabase dashboard or with the service-role key, never by the user themselves.
// cache() means the check runs once per request even if the layout and the page both call it.
export const requireAdmin = cache(async () => {
  await io(); // creating the client and checking the login read the clock (token expiry), so this must run at request time, never at prerender
  const supabase = await sessionClient();
  const { data, error } = await supabase.auth.getUser(); // verifies the token with Supabase
  const user = data.user;
  if (error || !user || user.app_metadata?.role !== "superadmin") redirect("/admin/login");
  return { supabase, user };
});
