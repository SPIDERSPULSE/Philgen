"use client";

import { useState, useTransition } from "react";
import { updateBooking } from "@/app/admin/bookings/actions";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { formatBookingTime, type Booking } from "@/lib/bookings";

const small = { variant: "outline", size: "sm" } as const;

/** Kenyan numbers typed as 07… or 01… need the country code for WhatsApp. */
function whatsappNumber(phone: string) {
  const d = phone.replace(/\D/g, "");
  if (d.startsWith("0")) return `254${d.slice(1)}`;
  return d.length === 9 ? `254${d}` : d;
}

export function BookingCard({ booking: b }: { booking: Booking }) {
  const [pending, start] = useTransition();
  const [moving, setMoving] = useState(false);
  const [error, setError] = useState("");
  const when = formatBookingTime(b.date, b.time);
  const open = b.status === "requested" || b.status === "confirmed";
  const text =
    b.status === "requested"
      ? `Hello ${b.name}, thank you for your request for a ${b.visit.toLowerCase()} on ${when}. This is the Philgen team.`
      : `Hello ${b.name}, your ${b.visit.toLowerCase()} with Philgen is confirmed for ${when}${b.location ? ` at ${b.location}` : ""}.`;

  function save(change: Omit<Parameters<typeof updateBooking>[0], "id">) {
    setError("");
    start(async () => {
      const problem = await updateBooking({ id: b.id, ...change });
      if (problem) setError(problem);
      else setMoving(false);
    });
  }

  return (
    <article className="admin-card-list__item" aria-busy={pending}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-navy">{when}</h3>
          <p>
            {b.visit}
            {b.location ? `, ${b.location}` : ""}
          </p>
        </div>
        <Badge>{b.status}</Badge>
      </div>
      <p className="mt-2 font-semibold text-navy">{b.name}</p>
      <p className="text-sm text-muted break-words">
        {[b.phone, b.email, b.service].filter(Boolean).join(" · ")}
      </p>
      <p className="mt-2 text-sm whitespace-pre-line">{b.message.replace(/^\[Beryl booking\][^\n]*\n?/, "")}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {b.status === "requested" ? (
          <Button size="sm" disabled={pending} onClick={() => save({ status: "confirmed" })}>
            Confirm
          </Button>
        ) : null}
        {b.status === "confirmed" ? (
          <Button size="sm" disabled={pending} onClick={() => save({ status: "completed" })}>
            Mark as done
          </Button>
        ) : null}
        {open ? (
          <Button {...small} disabled={pending} aria-expanded={moving} onClick={() => setMoving((v) => !v)}>
            Change time
          </Button>
        ) : null}
        {b.phone ? (
          <>
            <a className={buttonVariants(small)} href={`tel:${b.phone.replace(/[^\d+]/g, "")}`}>
              Call
            </a>
            <a
              className={buttonVariants(small)}
              href={`https://wa.me/${whatsappNumber(b.phone)}?text=${encodeURIComponent(text)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </>
        ) : null}
        {b.email ? (
          <a
            className={buttonVariants(small)}
            href={`mailto:${b.email}?subject=${encodeURIComponent(`Your ${b.visit.toLowerCase()} with Philgen`)}&body=${encodeURIComponent(text)}`}
          >
            Email
          </a>
        ) : null}
        {open ? (
          <Button
            variant="ghost"
            size="sm"
            disabled={pending}
            onClick={() => {
              if (window.confirm(`Cancel the booking for ${b.name}?`)) save({ status: "cancelled" });
            }}
          >
            Cancel booking
          </Button>
        ) : null}
      </div>

      {moving ? (
        <form
          className="mt-4 flex flex-wrap items-end gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            const form = new FormData(e.currentTarget);
            save({ date: String(form.get("date")), time: String(form.get("time")) });
          }}
        >
          <label className="text-sm">
            New date
            <input type="date" name="date" defaultValue={b.date} required className="admin-input" />
          </label>
          <label className="text-sm">
            Time
            <input type="time" name="time" defaultValue={b.time} min="08:00" max="20:00" required className="admin-input" />
          </label>
          <Button size="sm" type="submit" disabled={pending}>
            Save new time
          </Button>
        </form>
      ) : null}
      {error ? (
        <p className="mt-3 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </article>
  );
}
