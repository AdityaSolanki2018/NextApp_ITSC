import { db } from "@/lib/db";

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const [name, email, phone, subject, message] = [
    "name",
    "email",
    "number",
    "type",
    "userQuery",
  ].map((key) => (typeof body?.[key] === "string" ? body[key].trim() : ""));
  if (
    !name ||
    name.length > 100 ||
    email.length > 255 ||
    subject.length > 200 ||
    !message ||
    message.length > 5000 ||
    !/^[^@\s.]+(?:\.[^@\s.]+)*@[^@\s]+\.[a-z]{2,}$/i.test(email) ||
    !/^(?:\+?91[ -]?)?\d(?:[ -]?\d){9}$/.test(phone)
  )
    return Response.json(
      { error: "Check your name, email, 10-digit phone number and message." },
      { status: 400 },
    );
  try {
    await db("customer_queries", "POST", {
      name,
      email,
      subject: subject || "General inquiry",
      message: "Phone: " + phone + "\n\n" + message,
    });
    return Response.json({ success: true }, { status: 201 });
  } catch {
    return Response.json(
      { error: "Could not save your inquiry. Please try again later." },
      { status: 503 },
    );
  }
}
