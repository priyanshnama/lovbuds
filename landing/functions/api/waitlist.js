// Cloudflare Pages Function: POST /api/waitlist. Saves the person and their answers to D1.
// The database is bound to this project as `DB` (see scripts/waitlist-schema.sql).
import { QUESTIONS, GENDERS, MIN_AGE, MAX_AGE } from "../../questions.js";

const reply = (status, body) => Response.json(body, { status });
const bad = (error) => reply(400, { error });

// Attempts allowed from one network per hour. Kept generous because mobile
// carriers, offices and colleges put many people behind one address.
const LIMIT = 10;
const WINDOW_SECONDS = 3600;

// The IP address, hashed. IPv6 is cut to its first four groups (/64), since one
// connection can use any address inside that block.
async function networkKey(ip) {
  let network = ip;
  if (ip.includes(":")) {
    const [head, tail = ""] = ip.split("::");
    const left = head ? head.split(":") : [];
    const right = tail ? tail.split(":") : [];
    const zeros = ip.includes("::") ? Array(Math.max(0, 8 - left.length - right.length)).fill("0") : [];
    network = [...left, ...zeros, ...right].slice(0, 4).join(":");
  }
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(network));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// Records the attempt and returns true, or returns false if the limit is used up.
async function allow(db, ip) {
  const now = Math.floor(Date.now() / 1000);
  const [, added] = await db.batch([
    db.prepare("DELETE FROM rate_limits WHERE at <= ?1").bind(now - WINDOW_SECONDS),
    db.prepare(
      `INSERT INTO rate_limits (network, at)
       SELECT ?1, ?2 WHERE (SELECT COUNT(*) FROM rate_limits WHERE network = ?1) < ?3`,
    ).bind(await networkKey(ip), now, LIMIT),
  ]);
  return added.meta.changes > 0;
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return reply(503, { error: "Sign-ups are not open yet. Please try later." });
  if (!(request.headers.get("content-type") || "").startsWith("application/json")) {
    return bad("Unsupported request.");
  }

  if (!(await allow(env.DB, request.headers.get("cf-connecting-ip") || "unknown"))) {
    return reply(429, { error: "Too many tries from your network. Please try again in an hour." });
  }

  const raw = await request.text();
  if (raw.length > 4000) return bad("Unsupported request.");
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return bad("Unsupported request.");
  }
  if (!data || typeof data !== "object") return bad("Unsupported request.");

  // Trap field hidden from people; bots fill it. Pretend it worked.
  if (data.website) return reply(200, { ok: true });

  const email = String(data.email || "").trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return bad("Enter a valid email address.");
  }
  const age = Number(data.age);
  if (!Number.isInteger(age) || age < MIN_AGE || age > MAX_AGE) {
    return bad(`Lovbuds is for people aged ${MIN_AGE} to ${MAX_AGE}.`);
  }
  if (!GENDERS.includes(data.gender)) return bad("Choose your gender.");
  if (data.consent !== true) return bad("Please tick the consent box.");

  // Every question is optional. An answer that is given must be one of the options.
  const answered = [];
  for (const q of QUESTIONS) {
    const answer = data[q.id];
    if (answer === undefined) continue;
    if (!q.options.includes(answer)) return bad(`Please answer again: ${q.text}`);
    answered.push([q.text, answer]);
  }
  // A batch is one transaction. Answers go in first, and only while the email is
  // new, so a repeat email changes nothing: nobody can edit another person's
  // answers, and the reply is the same so the form does not reveal who signed up.
  const addAnswer = env.DB.prepare(
    `INSERT INTO signup_answers (email, question, answer)
     SELECT ?1, ?2, ?3 WHERE NOT EXISTS (SELECT 1 FROM signups WHERE email = ?1)`,
  );
  await env.DB.batch([
    ...answered.map(([question, answer]) => addAnswer.bind(email, question, answer)),
    env.DB.prepare("INSERT OR IGNORE INTO signups (email, age, gender) VALUES (?1, ?2, ?3)")
      .bind(email, age, data.gender),
  ]);

  return reply(200, { ok: true });
}
