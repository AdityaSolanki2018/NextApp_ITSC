import { db } from "@/lib/db";
import { servicePages } from "@/constants/servicePages";

export async function POST(request) {
  const data = await request.json().catch(() => null);
  if (!["/", "/contact", "/about", "/gallery", ...servicePages.map(page => `/${page.slug}`)].includes(data?.path))
    return new Response(null, { status: 400 });
  let referrer = null;
  try {
    referrer = new URL(data.referrer).hostname.slice(0, 255) || null;
  } catch {}
  const mobile = /mobile|android|ipad/i.test(request.headers.get("user-agent"));
  try {
    await db("page_views", "POST", {
      path: data.path,
      referrer,
      device_type: mobile ? "mobile" : "desktop",
    });
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
