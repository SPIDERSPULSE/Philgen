"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";

type Item = {
  id: string;
  title: string;
  body: string | null;
  href: string | null;
  read_at: string | null;
  created_at: string;
};

export function AdminNotificationsList({ items }: { items: Item[] }) {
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
    <div className="mt-8">
      {unread > 0 ? (
        <div className="mb-4 flex justify-end">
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
      <div className="admin-card-list">
        {local.map((n) => (
          <article
            key={n.id}
            className={`admin-card-list__item ${n.read_at ? "" : "border-l-4 border-l-orange"}`}
          >
            <h2 className="font-bold">{n.title}</h2>
            <p className="mt-1 text-sm text-muted">{n.body}</p>
            {n.href ? (
              <Link
                href={n.href}
                className="mt-1 inline-block text-xs font-semibold text-navy underline"
                onClick={() => {
                  if (!n.read_at) void markRead([n.id]);
                }}
              >
                {n.href}
              </Link>
            ) : null}
            <p className="mt-2 text-xs text-muted">
              {new Date(n.created_at).toLocaleString()}
              {n.read_at ? " · read" : " · unread"}
            </p>
            {!n.read_at ? (
              <button
                type="button"
                className="mt-2 text-xs font-semibold text-orange underline"
                disabled={pending}
                onClick={() => markRead([n.id])}
              >
                Mark read
              </button>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
