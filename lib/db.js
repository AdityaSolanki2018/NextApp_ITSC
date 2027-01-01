export async function db(path, method = "GET", data) {
  const res = await fetch(process.env.SUPABASE_URL + "/rest/v1/" + path, {
    method,
    cache: "no-store",
    headers: {
      apikey: process.env.SUPABASE_PUBLISHABLE_KEY,
      "x-itsc-token": process.env.ITSC_DB_TOKEN,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw Error("Database request failed " + res.status);
  return method === "GET" || path.startsWith("rpc/") ? res.json() : null;
}
