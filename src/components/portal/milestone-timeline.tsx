"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

export type PortalMilestone = {
  id: string;
  title: string;
  status: string;
  due_at: string | null;
  client_visible: boolean;
};

function statusLabel(status: string): string {
  return status.replace(/_/g, " ");
}

function parseTime(iso: string | null | undefined): number | null {
  if (!iso) return null;
  const t = Date.parse(iso);
  return Number.isFinite(t) ? t : null;
}

function ganttSpan(
  milestone: PortalMilestone,
  projectStart: number,
  projectEnd: number,
  index: number,
  milestones: PortalMilestone[],
): { left: number; width: number } | null {
  const due = parseTime(milestone.due_at);
  if (due == null) return null;
  const span = Math.max(projectEnd - projectStart, 1);
  const prevDue =
    index > 0
      ? parseTime(milestones[index - 1]?.due_at) ?? projectStart
      : projectStart;
  const barStart = Math.max(prevDue, projectStart);
  const barEnd = Math.min(Math.max(due, barStart + span * 0.02), projectEnd);
  const left = ((barStart - projectStart) / span) * 100;
  const width = Math.max(((barEnd - barStart) / span) * 100, 2);
  return { left, width };
}

export function MilestoneTimeline({
  projectId,
  milestones,
  projectStartDate,
  projectEndDate,
}: {
  projectId: string;
  milestones: PortalMilestone[];
  projectStartDate: string | null;
  projectEndDate: string | null;
}) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const sorted = [...milestones].sort((a, b) => {
    const ta = parseTime(a.due_at) ?? Number.MAX_SAFE_INTEGER;
    const tb = parseTime(b.due_at) ?? Number.MAX_SAFE_INTEGER;
    return ta - tb;
  });

  const start =
    parseTime(projectStartDate) ??
    parseTime(sorted.find((m) => m.due_at)?.due_at ?? null) ??
    Date.now();
  const end =
    parseTime(projectEndDate) ??
    parseTime([...sorted].reverse().find((m) => m.due_at)?.due_at ?? null) ??
    start + 30 * 24 * 60 * 60 * 1000;

  async function approve(milestoneId: string) {
    setBusyId(milestoneId);
    setError("");
    const supabase = createClient();
    const { error: updateError } = await supabase
      .from("philgen_project_milestones")
      .update({ status: "done" })
      .eq("id", milestoneId)
      .eq("project_id", projectId);
    setBusyId(null);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    router.refresh();
  }

  const withDue = sorted.filter((m) => m.due_at);
  const showGantt = withDue.length > 0 && end > start;

  return (
    <div className="portal-milestones">
      {error ? <p className="text-sm text-red-700">{error}</p> : null}

      {showGantt ? (
        <div className="portal-gantt">
          <GanttHeader
            startLabel={projectStartDate}
            endLabel={projectEndDate}
          />
          <ul className="portal-gantt__rows">
            {sorted.map((m, index) => {
              const span = ganttSpan(m, start, end, index, sorted);
              if (!span) return null;
              return (
                <li key={`g-${m.id}`} className="portal-gantt__row">
                  <span className="portal-gantt__label">{m.title}</span>
                  <div className="portal-gantt__track" aria-hidden>
                    <span
                      className={`portal-gantt__bar portal-gantt__bar--${m.status}`}
                      style={{ left: `${span.left}%`, width: `${span.width}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      {sorted.length > 0 ? (
        <ol className="portal-milestone-timeline">
          {sorted.map((m) => {
            const canApprove = m.client_visible && m.status === "in_progress";
            return (
              <li
                key={m.id}
                className={`portal-milestone-timeline__item portal-milestone-timeline__item--${m.status}`}
              >
                <p className="portal-milestone-timeline__title">{m.title}</p>
                <p className="portal-milestone-timeline__meta">
                  <span>{statusLabel(m.status)}</span>
                  {m.due_at ? (
                    <span>
                      Due {new Date(m.due_at).toLocaleDateString()}
                    </span>
                  ) : (
                    <span>No due date</span>
                  )}
                </p>
                {canApprove ? (
                  <Button
                    type="button"
                    size="sm"
                    disabled={busyId === m.id}
                    onClick={() => approve(m.id)}
                    className="mt-2"
                  >
                    {busyId === m.id ? "Approving…" : "Approve"}
                  </Button>
                ) : null}
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="text-sm text-muted">No milestones published for this project yet.</p>
      )}
    </div>
  );
}

function GanttHeader({
  startLabel,
  endLabel,
}: {
  startLabel: string | null;
  endLabel: string | null;
}) {
  return (
    <div className="portal-gantt__header">
      <span>
        {startLabel ? new Date(startLabel).toLocaleDateString() : "Start"}
      </span>
      <span>Schedule</span>
      <span>
        {endLabel ? new Date(endLabel).toLocaleDateString() : "End"}
      </span>
    </div>
  );
}