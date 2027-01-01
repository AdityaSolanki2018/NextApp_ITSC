"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import ChatWidget from "./ChatWidget";
import FloatingContact from "./FloatingContact";

export default function SiteShell({ header, footer, children }) {
  const path = usePathname();
  const previous = useRef(null);
  const admin = path.startsWith("/admin");
  useEffect(() => {
    if (previous.current === path) return;
    const referrer = previous.current ? location.origin : document.referrer;
    previous.current = path;
    if (!admin)
      fetch("/api/track", {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path, referrer }),
      }).catch(() => {});
  }, [path, admin]);
  return admin ? (
    children
  ) : (
    <>
      {header}
      {children}
      {footer}
      <ChatWidget />
      <FloatingContact />
    </>
  );
}
