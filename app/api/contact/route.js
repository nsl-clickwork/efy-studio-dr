import nodemailer from 'nodemailer';
import { studioInfo } from '@/app/data/content';

// Contact form delivery via SMTP (Google Workspace of the studio).
// Required env on the server: SMTP_USER, SMTP_PASS (app password).
// Optional: SMTP_HOST (default smtp.gmail.com), SMTP_PORT (default 465), CONTACT_TO (default studio email).
// Without SMTP_USER/SMTP_PASS the route answers 503 and the form falls back to the visitor's email app.

const LIMITS = { name: 120, email: 200, subject: 60, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_FILL_MS = 3000;

// Simple per-IP throttle (in memory, per server instance)
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

function throttled(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((ts) => now - ts < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const oneLine = (value) => String(value ?? '').replace(/[\r\n]+/g, ' ').trim();

export async function POST(request) {
  const { SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    return Response.json({ ok: false, error: 'not_configured' }, { status: 503 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'invalid' }, { status: 400 });
  }

  // Bots: honeypot filled or form sent impossibly fast → pretend success, send nothing
  const elapsed = Date.now() - Number(body.startedAt || 0);
  if (body.website || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    return Response.json({ ok: true });
  }

  const name = oneLine(body.name);
  const email = oneLine(body.email);
  const subject = oneLine(body.subject);
  const message = String(body.message ?? '').trim();

  if (
    !name || !email || !message ||
    name.length > LIMITS.name || email.length > LIMITS.email ||
    subject.length > LIMITS.subject || message.length > LIMITS.message ||
    !EMAIL_RE.test(email)
  ) {
    return Response.json({ ok: false, error: 'invalid' }, { status: 400 });
  }

  const ip = oneLine(request.headers.get('x-forwarded-for')?.split(',')[0]) || 'unknown';
  if (throttled(ip)) {
    return Response.json({ ok: false, error: 'rate_limited' }, { status: 429 });
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: `"${studioInfo.name} Website" <${SMTP_USER}>`,
      to: process.env.CONTACT_TO || studioInfo.contact.email,
      replyTo: { name, address: email },
      subject: `Kontaktformular: ${subject || 'Anfrage'} – ${name}`,
      text: `${message}\n\n— \n${name}\n${email}\n\n(Gesendet über das Kontaktformular auf efystudios.de)`,
    });
  } catch (err) {
    console.error('[contact] send failed:', err?.message);
    return Response.json({ ok: false, error: 'send_failed' }, { status: 502 });
  }

  return Response.json({ ok: true });
}
