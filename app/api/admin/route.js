import { SignJWT, jwtVerify } from "jose";
import { timingSafeEqual, createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { SITE_URL } from "@/lib/seo";

const secret = process.env.ITSC_ADMIN_KEY || "";
const key = new TextEncoder().encode(secret);
const digest = (value) => createHash("sha256").update(value).digest();
const cookie = "itsc_session";
function reply(data, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
}
async function authorized(req) {
  if (key.length < 32) return false;
  try {
    await jwtVerify(req.cookies.get(cookie)?.value, key, {
      algorithms: ["HS256"],
      audience: "itsc-admin",
    });
    return true;
  } catch {
    return false;
  }
}
export async function GET(req) {
  if (!(await authorized(req)))
    return reply({ error: "Sign in required" }, 401);
  const search = req.nextUrl.searchParams;
  try {
    if (search.has("days"))
      return reply(
        await db("rpc/itsc_traffic", "POST", {
          days: search.get("days") === "30" ? 30 : 7,
        }),
      );
    const before = Number(search.get("before")) || 0;
    return reply(
      await db(
        "customer_queries?order=id.desc&limit=51" +
          (before ? "&id=lt." + before : ""),
      ),
    );
  } catch {
    return reply(
      { error: "Database unavailable. Check the connection and migration." },
      503,
    );
  }
}
export async function POST(req) {
  const allowedOrigin = process.env.NODE_ENV === "production"
    ? process.env.ITSC_SITE_ORIGIN || SITE_URL
    : req.nextUrl.protocol + "//" + req.headers.get("host");
  if (
    req.headers.get("origin") !== allowedOrigin ||
    req.headers.get("content-type") !== "application/json"
  )
    return reply({}, 403);
  const body = await req.json().catch(() => null);
  const action = body?.action;
  if (action === "logout" || action === "login") {
    let token = "";
    if (action === "login") {
      if (key.length < 32)
        return reply({ error: "Configure ITSC_ADMIN_KEY first." }, 503);
      if (
        typeof body.password !== "string" ||
        !timingSafeEqual(digest(secret), digest(body.password))
      )
        return reply({ error: "Invalid access key." }, 401);
      token = await new SignJWT({})
        .setProtectedHeader({ alg: "HS256" })
        .setAudience("itsc-admin")
        .setExpirationTime("8h")
        .sign(key);
    }
    const res = reply({ ok: true });
    res.cookies.set(cookie, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/api/admin",
      maxAge: token ? 28800 : 0,
    });
    return res;
  }
  if (!(await authorized(req))) return reply({}, 401);
  if (
    !Number.isSafeInteger(body?.id) ||
    !["delete", "read", "unread"].includes(action)
  )
    return reply({}, 400);
  try {
    if (action === "delete")
      await db("customer_queries?id=eq." + body.id, "DELETE");
    else
      await db("customer_queries?id=eq." + body.id, "PATCH", {
        is_read: action === "read",
      });
    return reply({ ok: true });
  } catch {
    return reply({ error: "Could not update inquiry." }, 503);
  }
}
