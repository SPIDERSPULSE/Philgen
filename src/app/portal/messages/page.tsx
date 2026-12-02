import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import { MessageComposer } from "@/components/portal/message-composer";
import { EmptyState } from "@/components/ui/empty-state";

export default async function PortalMessagesPage() {
  const { clientUserId } = await requirePortalScope();
  const supabase = await createClient();

  const { data: projects } = await supabase
    .from("philgen_projects")
    .select("id, title")
    .eq("user_id", clientUserId);

  const projectId = projects?.[0]?.id;
  const { data: messages } = projectId
    ? await supabase
        .from("philgen_messages")
        .select("*")
        .eq("project_id", projectId)
        .order("created_at", { ascending: true })
    : { data: [] };

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Messages</h1>
      <p className="mt-2 text-muted">
        Direct communication with Philgen on your active project.
      </p>

      {!projectId ? (
        <div className="mt-8">
          <EmptyState
            title="No project to message about"
            description="Messaging unlocks once a project is assigned to your account."
            action={
              <Link
                href="/portal/request-project"
                className="inline-block text-sm font-semibold text-orange"
              >
                Request a project →
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-line bg-white p-5">
          <p className="mb-4 text-sm font-semibold text-navy">
            {projects?.[0]?.title}
          </p>
          <div className="mb-6 max-h-80 space-y-3 overflow-y-auto">
            {messages && messages.length > 0 ? (
              messages.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-lg px-4 py-3 text-sm ${
                    m.sender_id === clientUserId
                      ? "ml-8 bg-navy text-white"
                      : "mr-8 bg-sand"
                  }`}
                >
                  {m.content}
                </div>
              ))
            ) : (
              <EmptyState
                title="No messages yet"
                description="Say hello below — the Philgen team will reply here."
              />
            )}
          </div>
          <MessageComposer projectId={projectId} />
        </div>
      )}
    </div>
  );
}
