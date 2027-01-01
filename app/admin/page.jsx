"use client";
import { useState, useEffect, useRef } from "react";
import {
  Inbox,
  ChartColumn,
  LogOut,
  Trash2,
  Mail,
  RefreshCw,
  LockKeyhole,
} from "lucide-react";
import "./admin.css";

export default function Admin() {
  const [auth, setAuth] = useState(null),
    [error, setError] = useState("");
  const [rows, setRows] = useState([]),
    [selected, select] = useState(null);
  const [days, period] = useState(0),
    [stats, setStats] = useState(null);
  const [search, filter] = useState(""),
    [busy, wait] = useState(false);
  const [history, stack] = useState([0]);
  const cursor = history.at(-1);
  const current = useRef(0);
  const mail = rows.find((r) => r.id === selected);
  async function request(payload, query = "") {
    const res = await fetch(
      "/api/admin" + query,
      payload
        ? {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        : { cache: "no-store" },
    );
    const data = await res.json();
    if (res.status === 401) {
      setAuth(false);
      setRows([]);
      setStats(null);
      select(null);
      if (!payload) return null;
    }
    if (!res.ok) throw Error(data.error || "Request failed. Sign in again.");
    return data;
  }
  async function run(job) {
    wait(true);
    setError("");
    try {
      await job();
    } catch (e) {
      setError(e.message);
    } finally {
      wait(false);
    }
  }
  async function load() {
    const seq = ++current.current;
    await run(async () => {
      const data = await request(
        null,
        days ? "?days=" + days : "?before=" + cursor,
      );
      if (!data || seq !== current.current) return;
      setAuth(true);
      if (days) setStats(data);
      else setRows(data);
    });
  }
  useEffect(() => {
    setStats(null);
    select(null);
    load();
  }, [days, cursor]);
  function act(action, id) {
    if (action === "delete" && !confirm("Permanently delete this inquiry?"))
      return;
    run(async () => {
      await request({ action, id });
      if (action === "delete") {
        select(null);
        await load();
      } else
        setRows((list) =>
          list.map((r) =>
            r.id === id ? { ...r, is_read: action === "read" } : r,
          ),
        );
    });
  }
  const warning = error && (
    <p role="alert" className="my-4 text-red-700">
      {error}
    </p>
  );
  if (!auth)
    return (
      <main className="desk login">
        <form
          className="panel w-full max-w-sm p-8"
          onSubmit={(e) => {
            e.preventDefault();
            const password = e.currentTarget.password.value;
            run(async () => {
              await request({ action: "login", password });
              setAuth(true);
              await load();
            });
          }}
        >
          <LockKeyhole className="mb-6 text-teal-700" size={32} />
          <small>ITSC / PRIVATE</small>
          <h1>Admin sign in</h1>
          <label>
            Admin access key
            <input
              required
              name="password"
              type="password"
              autoComplete="current-password"
              className="mt-2"
            />
          </label>
          {warning}
          <button disabled={busy} className="primary mt-5 w-full">
            Sign in
          </button>
        </form>
      </main>
    );
  const list = rows
    .slice(0, 50)
    .filter((r) =>
      [r.name, r.email, r.subject, r.message]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
  return (
    <main className="desk">
      <header>
        <strong>
          ITSC <span className="font-normal opacity-70"> / Admin</span>
        </strong>
        <button
          onClick={() =>
            run(async () => {
              await request({ action: "logout" });
              location.reload();
            })
          }
        >
          <LogOut />
          Sign out
        </button>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex gap-2 flex-wrap">
          <button aria-pressed={!days} onClick={() => period(0)}>
            <Inbox />
            Inbox
          </button>
          <button aria-pressed={!!days} onClick={() => period(days || 7)}>
            <ChartColumn />
            Analytics
          </button>
          <button
            className="ml-auto"
            aria-label="Refresh"
            disabled={busy}
            onClick={load}
          >
            <RefreshCw />
          </button>
        </div>
        {warning}
        <h1>{days ? "Website traffic" : "Customer inquiries"}</h1>
        {days ? (
          <>
            <div className="flex gap-2 mb-5">
              {[7, 30].map((n) => (
                <button
                  key={n}
                  aria-pressed={n === days}
                  onClick={() => period(n)}
                >
                  {n} days
                </button>
              ))}
            </div>
            {stats && <Traffic data={stats} />}
          </>
        ) : (
          <section className="panel grid md:grid-cols-[38%_1fr] overflow-hidden">
            <div className="md:border-r">
              <div className="p-4">
                <input
                  placeholder="Search this page"
                  value={search}
                  onChange={(e) => filter(e.target.value)}
                />
              </div>
              <div className="max-h-[45vh] md:max-h-[60vh] overflow-y-auto">
                {!list.length && (
                  <p className="p-6">
                    {busy ? "Loading…" : search ? "No matches" : "No inquiries"}
                  </p>
                )}
                {list.map((r) => (
                  <button
                    key={r.id}
                    className="letter"
                    aria-current={selected === r.id}
                    onClick={() => {
                      select(r.id);
                      if (!r.is_read) act("read", r.id);
                    }}
                  >
                    <span className="flex justify-between gap-2">
                      <b className="truncate">
                        {!r.is_read && (
                          <span className="text-teal-600" aria-label="Unread">
                            ●{" "}
                          </span>
                        )}
                        {r.name}
                      </b>
                      <time>{r.created_at.slice(0, 10)}</time>
                    </span>
                    <span className="block truncate capitalize">
                      {r.subject}
                    </span>
                  </button>
                ))}
              </div>
              <div className="flex justify-between p-3">
                {cursor > 0 && (
                  <button onClick={() => stack(history.slice(0, -1))}>
                    Newer
                  </button>
                )}
                {rows.length > 50 && (
                  <button onClick={() => stack([...history, rows[49].id])}>
                    Older
                  </button>
                )}
              </div>
            </div>
            {mail ? (
              <article className="p-6 min-w-0 break-words">
                <div className="flex flex-wrap gap-2 justify-between">
                  <button
                    disabled={busy}
                    onClick={() =>
                      act(mail.is_read ? "unread" : "read", mail.id)
                    }
                  >
                    <Mail />
                    Mark {mail.is_read ? "unread" : "read"}
                  </button>
                  <button
                    disabled={busy}
                    className="text-red-700"
                    onClick={() => act("delete", mail.id)}
                  >
                    <Trash2 />
                    Delete
                  </button>
                </div>
                <h1 className="capitalize">{mail.subject}</h1>
                <b>{mail.name}</b> ·{" "}
                <a
                  className="text-teal-700"
                  href={"mailto:" + encodeURIComponent(mail.email)}
                >
                  {mail.email}
                </a>
                <p className="whitespace-pre-wrap mt-6 border-t pt-5">
                  {mail.message}
                </p>
              </article>
            ) : (
              <div className="grid place-content-center min-h-64 text-center text-slate-500">
                <Inbox className="mx-auto mb-3" />
                Select an inquiry to read
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}

function Traffic({ data: { total, daily, pages, devices } }) {
  const max = Math.max(1, ...daily.map((d) => d.views));
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <section className="panel p-6 md:col-span-2">
        <div className="flex gap-10">
          <div>
            <small>ALL TIME</small>
            <h1>{total}</h1>
          </div>
          <div>
            <small>LAST {daily.length} DAYS</small>
            <h1>{daily.reduce((a, d) => a + d.views, 0)}</h1>
          </div>
        </div>
        <b>Daily page views · UTC</b>
        <div className="flex gap-2 overflow-x-auto pt-4">
          {daily.map((d) => (
            <div
              key={d.day}
              className="flex-1 min-w-8 text-center text-xs"
              title={d.day}
            >
              <div className="h-44 flex flex-col justify-end">
                {d.views}
                <div
                  className="bg-teal-600 rounded-t mt-1"
                  style={{ height: 2 + (140 * d.views) / max }}
                />
              </div>
              {d.day.slice(5)}
            </div>
          ))}
        </div>
      </section>
      {[
        ["Pages", pages],
        ["Devices", devices],
      ].map(([title, list]) => (
        <section key={title} className="panel p-6">
          <b>{title}</b>
          {!list.length && <p className="mt-4">No views in this period</p>}
          {list.map((d) => (
            <div className="mt-4" key={d.label}>
              <div className="flex justify-between">
                {d.label || "Unknown"}
                <b>{d.views}</b>
              </div>
              <div className="bg-slate-100 rounded">
                <div
                  className="h-2 mt-2 bg-teal-600 rounded"
                  style={{ width: (100 * d.views) / list[0].views + "%" }}
                />
              </div>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
