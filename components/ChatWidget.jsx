"use client";

import { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Send, LoaderCircle } from "lucide-react";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottom = useRef(null);

  useEffect(() => {
    if (open) bottom.current?.scrollIntoView({ block: "nearest" });
  }, [open, messages, loading, error]);

  async function submit(event) {
    event.preventDefault();
    const message = input.trim();
    if (!message || loading) return;
    setLoading(true);
    setError("");
    setInput("");
    const history = messages.slice(-20).map(({ role, content }) => ({ role, content: content.slice(0, 4000) }));
    setMessages([...messages, { role: "user", content: message }]);
    try {
      const response = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(typeof data.detail === "string" ? data.detail : "Please check your message and try again.");
      setMessages(previous => [...previous, { role: "assistant", content: data.answer, sources: data.sources, queryFormUrl: data.query_form_url }]);
    } catch (exc) {
      setError(exc.message || "Unable to send your message.");
      setMessages(messages);
      setInput(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col items-end gap-3 font-sans">
      {open && (
        <section role="dialog" aria-label="ITSC assistant" className="flex h-[min(540px,calc(100dvh-110px))] w-[min(380px,calc(100vw-40px))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl">
          <header className="flex items-center gap-3 bg-slate-900 px-4 py-4 text-white">
            <MessageCircle className="size-6 text-yellow-400" />
            <div className="flex-1"><h2 className="font-semibold">ITSC Assistant</h2><p className="text-xs text-slate-300">Ask about our IT services</p></div>
            <button type="button" aria-label="Close chat" onClick={() => setOpen(false)} className="rounded p-2 hover:bg-slate-700"><X className="size-5" /></button>
          </header>
          <div role="log" aria-live="polite" className="flex flex-1 flex-col gap-3 overflow-y-auto bg-slate-50 p-4 text-sm">
            <p className="self-start rounded-2xl rounded-tl-sm bg-white p-3 shadow-sm">Hello! How can I help you with IT Solutions &amp; Consultancy?</p>
            {messages.map((entry, index) => (
              <div key={index} className={`max-w-[90%] whitespace-pre-wrap break-words rounded-2xl p-3 ${entry.role === "user" ? "self-end rounded-tr-sm bg-slate-900 text-white" : "self-start rounded-tl-sm bg-white shadow-sm"}`}>
                {entry.content}
                {entry.queryFormUrl === "/contact#query-form" && <a href="/contact#query-form" onClick={() => setOpen(false)} className="mt-3 block rounded-lg bg-slate-900 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-slate-700">Open query form</a>}
                {!!entry.sources?.length && <p className="mt-2 text-xs text-slate-500">Sources: {entry.sources.join(", ")}</p>}
              </div>
            ))}
            {loading && <p className="flex items-center gap-2 text-slate-500"><LoaderCircle className="size-4 animate-spin" /> Finding an answer…</p>}
            {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-700">{error}</p>}
            <div ref={bottom} />
          </div>
          <form onSubmit={submit} className="flex items-center gap-2 border-t p-3">
            <input aria-label="Your message" value={input} onChange={event => setInput(event.target.value)} maxLength={4000} disabled={loading} placeholder="Type your question…" className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-700" />
            <button type="submit" aria-label="Send message" disabled={!input.trim() || loading} className="rounded-xl bg-slate-900 p-3 text-white disabled:opacity-40"><Send className="size-4" /></button>
          </form>
        </section>
      )}
      <button type="button" aria-label={open ? "Close chat" : "Open chat"} aria-expanded={open} onClick={() => setOpen(!open)} className="flex size-14 items-center justify-center rounded-full bg-slate-900 text-yellow-400 shadow-lg hover:bg-slate-800"><span>{open ? <X /> : <MessageCircle />}</span></button>
    </div>
  );
}
