"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";

export type PortalNotification = {
  id: string;
  title: string;
  body: string | null;
  href: string | null;
  read_at: string | null;
  created_at: string;
};

export function NotificationsList({ items }: { items: PortalNotification[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [local, setLocal] = useState(items);
  const unread = local.filter((n) => !n.read_at).length;

  async function markRead(ids?: string[]) {
    const res = await fetch("/api/notifications/read", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ids?.length ? { ids } : { all: true }),
    });
    if (!res.ok) return;
    const now = new Date().toISOString();
    setLocal((prev) =>
      prev.map((n) =>
        !ids || ids.includes(n.id) ? { ...n, read_at: n.read_at ?? now } : n,
      ),
    );
    startTransition(() => router.refresh());
  }

  return (
    <div>
      {unread > 0 ? (
        <div className="mt-4 flex justify-end">
          <Button
            type="button"
            variant="outline"
            disabled={pending}
            onClick={() => markRead()}
          >
            Mark all as read
          </Button>
        </div>
      ) : null}

      <ul className="mt-6 space-y-3">
        {local.map((n) => (
          <li
            key={n.id}
            className={`rounded-xl border border-line bg-white px-5 py-4 ${n.read_at ? "opacity-75" : ""}`}
          >
            <p className="font-semibold text-navy">{n.title}</p>
            {n.body ? <p className="mt-1 text-sm text-muted">{n.body}</p> : null}
            <p className="mt-2 text-xs text-muted">
              {new Date(n.created_at).toLocaleString()}
              {n.read_at ? " · read" : " · unread"}
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              {n.href ? (
                <Link
                  href={n.href}
                  className="text-sm font-semibold text-orange"
                  onClick={() => {
                    if (!n.read_at) void markRead([n.id]);
                  }}
                >
                  View
                </Link>
              ) : null}
              {!n.read_at ? (
                <button
                  type="button"
                  className="text-sm font-semibold text-navy underline"
                  disabled={pending}
                  onClick={() => markRead([n.id])}
                >
                  Mark read
                </button>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
