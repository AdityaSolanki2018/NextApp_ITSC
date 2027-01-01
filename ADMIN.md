# ITSC administration

Run npm ci and npm run dev. Visit /admin directly. Use the ITSC_ADMIN_KEY value in .env.local as the access key. Sessions expire after eight hours. Rotate that random 32-byte hex key and restart the server to invalidate all sessions.

The Supabase project itsc-rag already has both migrations. Copy the four variables in .env.local to server-side deployment secrets and use HTTPS in production. Never expose ITSC_DB_TOKEN or ITSC_ADMIN_KEY in client code. Keep a secure backup outside Git.

For a fresh database, generate separate random 32-byte hex strings for ITSC_ADMIN_KEY and ITSC_DB_TOKEN. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY from the project. Replace the digest in the second migration with the SHA-256 hex digest of the literal token string before applying migrations in order. For rotation on an existing database, replace private.itsc_access via a new migration and update the matching environment variable together.

The public forms store phone numbers in the message and inquiry type in the subject. Search covers the current 50-message page. Deletes are permanent. Traffic counts public route loads and client navigations, not unique visitors. Referrers are hostnames only. Reports use UTC. Add new public paths to the track endpoint allowlist.

Before public launch, configure request rate limits for the public APIs at the hosting edge and set a retention policy for customer data.
