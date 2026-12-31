"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { siteConfig } from "@/lib/site";

type Message = { role: "user" | "assistant"; content: string };

const STORAGE_KEY = "philgen_beryl_chat";
const MAX_INPUT = 1500;

const GREETING =
  "Hi, I'm Beryl, Philgen's AI assistant. Ask me about services, prices or your project, and I can pass your details to the team.";

const SUGGESTIONS = [
  "How much does it cost to build a 3-bedroom house?",
  "Can you supervise my site while I'm abroad?",
  "I'd like to book a site visit",
];

/** Renders the small markdown subset Beryl uses, without injecting any HTML. */
function inline(text: string, onNavigate: () => void): ReactNode[] {
  return text
    .split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g)
    .map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      const href = link?.[2] ?? (/^https?:\/\//.test(part) ? part : null);
      const label = link?.[1] ?? part;
      if (href && /^\/(?!\/)/.test(href)) {
        return (
          <Link key={i} href={href} onClick={onNavigate}>
            {label}
          </Link>
        );
      }
      if (href && /^(https?:\/\/|tel:|mailto:)/.test(href)) {
        const external = href.startsWith("http");
        return (
          <a
            key={i}
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {label}
          </a>
        );
      }
      if (link) return <Fragment key={i}>{label}</Fragment>;
      if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>;
      return <Fragment key={i}>{part}</Fragment>;
    });
}

function MessageText({ text, onNavigate }: { text: string; onNavigate: () => void }) {
  const blocks: ReactNode[] = [];
  let items: string[] = [];
  const flush = () => {
    if (!items.length) return;
    blocks.push(
      <ul key={blocks.length}>
        {items.map((item, i) => (
          <li key={i}>{inline(item, onNavigate)}</li>
        ))}
      </ul>,
    );
    items = [];
  };
  for (const line of text.split("\n")) {
    const bullet = line.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (bullet) {
      items.push(bullet[1]);
      continue;
    }
    flush();
    if (line.trim()) blocks.push(<p key={blocks.length}>{inline(line, onNavigate)}</p>);
  }
  flush();
  return <>{blocks}</>;
}

export function BerylChat({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const pathname = usePathname();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(saved)) setMessages(saved);
    } catch {
      /* start a fresh chat */
    }
    return () => abortRef.current?.abort();
  }, []);

  useEffect(() => {
    if (busy || messages.length === 0) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-60)));
    } catch {
      /* storage is optional */
    }
  }, [messages, busy]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    try {
      // Don't interrupt someone who is chatting with the newsletter popup.
      sessionStorage.setItem("philgen_exit_intent_shown", "1");
    } catch {
      /* ignore */
    }
  }, [open]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, open, error]);

  function close() {
    onOpenChange(false);
    requestAnimationFrame(() => launcherRef.current?.focus());
  }

  /** On phones the panel covers the page, so following a link closes it. */
  function onNavigate() {
    if (window.matchMedia("(max-width: 640px)").matches) onOpenChange(false);
  }

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const history: Message[] = [...messages, { role: "user", content }];
    setMessages(history);
    setInput("");
    setError(null);
    setBusy(true);
    const abort = new AbortController();
    abortRef.current = abort;

    try {
      const res = await fetch("/api/beryl", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history, page: pathname }),
        signal: abort.signal,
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
      if (abort.signal.aborted) return;
      const message = err instanceof Error && !(err instanceof TypeError) ? err.message : "";
      setError(
        message ||
          `I couldn't connect. Check your internet and try again, or call ${siteConfig.phoneDisplay}.`,
      );
      setMessages(messages);
      setInput(content);
    } finally {
      if (!abort.signal.aborted) setBusy(false);
    }
  }

  function reset() {
    abortRef.current?.abort();
    setBusy(false);
    setMessages([]);
    setError(null);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    inputRef.current?.focus();
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(input);
  }

  function onInputKey(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void send(input);
    }
  }

  if (!open) {
    return (
      <button
        ref={launcherRef}
        type="button"
        className="pg-beryl-launch"
        onClick={() => onOpenChange(true)}
        aria-haspopup="dialog"
      >
        <i className="fas fa-comment-dots" aria-hidden />
        <span>Ask Beryl</span>
      </button>
    );
  }

  const waiting = busy && messages.at(-1)?.role === "user";

  return (
    <section
      className="pg-beryl"
      role="dialog"
      aria-label="Chat with Beryl"
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <header className="pg-beryl__head">
        <span className="pg-beryl__avatar" aria-hidden>
          B
        </span>
        <div>
          <strong>Beryl</strong>
          <small>Philgen AI assistant</small>
        </div>
        {messages.length > 0 ? (
          <button type="button" onClick={reset} aria-label="Start a new chat" title="New chat">
            <i className="fas fa-redo" aria-hidden />
          </button>
        ) : null}
        <button type="button" onClick={close} aria-label="Close chat" title="Close">
          <i className="fas fa-times" aria-hidden />
        </button>
      </header>

      <div className="pg-beryl__log" ref={logRef} role="log" aria-live="polite" aria-busy={busy}>
        <div className="pg-beryl__msg">
          <p>{GREETING}</p>
        </div>
        {messages.map((m, i) => (
          <div
            key={i}
            className={`pg-beryl__msg${m.role === "user" ? " pg-beryl__msg--user" : ""}`}
          >
            {m.role === "user" ? (
              <p>{m.content}</p>
            ) : (
              <MessageText text={m.content} onNavigate={onNavigate} />
            )}
          </div>
        ))}
        {waiting ? (
          <div className="pg-beryl__msg pg-beryl__typing" role="status" aria-label="Beryl is typing">
            <span />
            <span />
            <span />
          </div>
        ) : null}
        {error ? (
          <div className="pg-beryl__error" role="alert">
            <MessageText text={error} onNavigate={onNavigate} />
          </div>
        ) : null}
        {messages.length === 0 ? (
          <div className="pg-beryl__suggest">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => void send(s)}>
                {s}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <form className="pg-beryl__form" onSubmit={onSubmit}>
        <textarea
          ref={inputRef}
          rows={1}
          value={input}
          maxLength={MAX_INPUT}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onInputKey}
          placeholder="Type your question"
          aria-label="Your message"
        />
        <button type="submit" disabled={busy || !input.trim()} aria-label="Send message">
          <i className="fas fa-arrow-up" aria-hidden />
        </button>
      </form>
      <p className="pg-beryl__note">
        AI replies can be wrong. Prices are guides only.{" "}
        <Link href="/privacy" onClick={onNavigate}>
          Privacy
        </Link>
      </p>
    </section>
  );
}
