"use client";

import { useEffect, useRef, useState } from "react";
import { MessageText } from "@/components/beryl/message-text";

type Message = { role: "user" | "assistant"; content: string };

const PROMPTS = [
  "What needs my attention today?",
  "Which bookings are coming up?",
  "Summarise the newest leads",
  "What are visitors asking you about?",
  "Which invoices are unpaid?",
];

export function StaffBeryl() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, error]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const history: Message[] = [...messages, { role: "user", content }];
    setMessages(history);
    setInput("");
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/admin/beryl", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      if (!res.ok || !res.body) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error);
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: reply }]);
      }
    } catch (err) {
      setMessages(messages);
      setInput(content);
      setError(
        err instanceof Error && err.message && !(err instanceof TypeError)
          ? err.message
          : "Could not reach Beryl. Check your connection and try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="staff-beryl">
      <div className="staff-beryl__log" ref={logRef} role="log" aria-live="polite" aria-busy={busy}>
        <div className="staff-beryl__msg">
          <p>Hi, I&apos;m Beryl. Ask me for an update and I&apos;ll check the live records.</p>
        </div>
        {messages.map((m, i) => (
          <div key={i} className={`staff-beryl__msg${m.role === "user" ? " is-user" : ""}`}>
            {m.role === "user" ? <p>{m.content}</p> : <MessageText text={m.content} internalOnly />}
          </div>
        ))}
        {busy && messages.at(-1)?.role === "user" ? (
          <div className="staff-beryl__msg" role="status">
            <p>Checking the records…</p>
          </div>
        ) : null}
        {error ? (
          <p className="staff-beryl__error" role="alert">
            {error}
          </p>
        ) : null}
      </div>
      <div className="staff-beryl__prompts">
        {PROMPTS.map((p) => (
          <button key={p} type="button" disabled={busy} onClick={() => void send(p)}>
            {p}
          </button>
        ))}
      </div>
      <form
        className="staff-beryl__form"
        onSubmit={(e) => {
          e.preventDefault();
          void send(input);
        }}
      >
        <input
          value={input}
          maxLength={1500}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about leads, bookings, invoices. Links are blocked."
          aria-label="Your question"
        />
        <button type="submit" disabled={busy || !input.trim()}>
          Send
        </button>
      </form>
    </div>
  );
}
