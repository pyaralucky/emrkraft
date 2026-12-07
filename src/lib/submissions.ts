import "server-only";
import { NextResponse } from "next/server";
import { Pool } from "pg";
import type { z } from "zod";
import { fieldErrors } from "./schemas";
import { site } from "./site";

export type SubmissionKind = "demo_request" | "contact" | "newsletter";

/* ---------- storage: PostgreSQL (optional) ---------- */
let pool: Pool | null = null;
let tableReady: Promise<unknown> | null = null;

function db() {
  if (!process.env.DATABASE_URL) return null;
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 3,
      ssl: /localhost|127\.0\.0\.1/.test(process.env.DATABASE_URL) ? undefined : { rejectUnauthorized: true },
    });
  }
  return pool;
}

async function store(kind: SubmissionKind, email: string, payload: Record<string, unknown>) {
  const p = db();
  if (!p) return false;
  tableReady ??= p.query(`
    CREATE TABLE IF NOT EXISTS website_submissions (
      id BIGSERIAL PRIMARY KEY,
      kind TEXT NOT NULL,
      email TEXT NOT NULL,
      payload JSONB NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE INDEX IF NOT EXISTS website_submissions_kind_created_idx
      ON website_submissions (kind, created_at DESC);
  `);
  try {
    await tableReady;
  } catch (err) {
    tableReady = null;
    throw err;
  }
  await p.query("INSERT INTO website_submissions (kind, email, payload) VALUES ($1, $2, $3)", [kind, email, payload]);
  return true;
}

/* ---------- notification: email via Resend (optional) ---------- */
const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function notify(kind: SubmissionKind, email: string, payload: Record<string, unknown>) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const rows = Object.entries(payload)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#64748B;vertical-align:top">${escapeHtml(k)}</td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(String(v ?? ""))}</td></tr>`,
    )
    .join("");
  const subject = { demo_request: "New demo request", contact: "New contact message", newsletter: "New newsletter subscriber" }[kind];
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.LEADS_FROM_EMAIL ?? `EMRKraft Website <website@${site.domain}>`,
      to: [process.env.LEADS_TO_EMAIL ?? site.email],
      reply_to: email,
      subject: `${subject} — ${email}`,
      html: `<div style="font-family:Inter,Arial,sans-serif;color:#172033"><h2 style="margin:0 0 12px">${subject}</h2><table style="border-collapse:collapse;font-size:14px">${rows}</table></div>`,
    }),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}`);
  return true;
}

/* ---------- basic per-IP rate limiting (per server instance) ---------- */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

/**
 * Shared handler for all website forms: validates input, drops bot traffic,
 * then stores the submission in PostgreSQL and/or emails it to the team.
 */
export async function handleSubmission<S extends z.ZodType<Record<string, unknown>>>(
  request: Request,
  kind: SubmissionKind,
  schema: S,
) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, message: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in: pretend success so bots get no signal.
  if (body && typeof body === "object" && typeof (body as { website?: unknown }).website === "string" && (body as { website: string }).website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Please check the highlighted fields.", errors: fieldErrors(parsed.error) },
      { status: 422 },
    );
  }

  const { website: _honeypot, ...payload } = parsed.data as Record<string, unknown>;
  const email = String(payload.email);

  const results = await Promise.allSettled([store(kind, email, payload), notify(kind, email, payload)]);
  for (const r of results) if (r.status === "rejected") console.error(`[${kind}] delivery failed:`, r.reason);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value);

  if (!delivered) {
    if (process.env.NODE_ENV !== "production") {
      // Local development without a database or email key: log and succeed.
      console.info(`[${kind}] (dev, not persisted)`, payload);
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json(
      { ok: false, message: `We couldn't send your request right now. Please email us at ${site.email}.` },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true });
}
