// Cloudflare Pages Function: POST /api/waitlist. Saves one entry per email to D1.
// The database is bound to this project as `DB` (see scripts/waitlist-schema.sql).
import { QUESTIONS, GENDERS, MIN_AGE, MAX_AGE } from "../../questions.js";

const reply = (status, body) => Response.json(body, { status });
const bad = (error) => reply(400, { error });

export async function onRequestPost({ request, env }) {
  if (!env.DB) return reply(503, { error: "Sign-ups are not open yet. Please try later." });
  if (!(request.headers.get("content-type") || "").startsWith("application/json")) {
    return bad("Unsupported request.");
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

  const answers = [];
  for (const q of QUESTIONS) {
    const answer = data[q.id];
    if (!q.options.includes(answer)) return bad(`Please answer: ${q.text}`);
    answers.push(answer);
  }

  const columns = ["email", "age", "gender", ...QUESTIONS.map((q) => q.id)];
  // A repeat email is ignored, so nobody can overwrite another person's answers,
  // and the reply is the same so the form does not reveal who has signed up.
  await env.DB.prepare(
    `INSERT OR IGNORE INTO waitlist (${columns.join(", ")}) VALUES (${columns.map(() => "?").join(", ")})`,
  )
    .bind(email, age, data.gender, ...answers)
    .run();

  return reply(200, { ok: true });
}
