import { redirect } from "next/navigation";
import { getPortalActor } from "@/lib/portal-actor";

/** Resolves the authenticated portal user and optional impersonation target. */
export async function requirePortalScope() {
  const actor = await getPortalActor();
  if (!actor) redirect("/login");
  return actor;
}