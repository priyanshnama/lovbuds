-- Waitlist table for the Cloudflare D1 database `lovbuds-waitlist`.
-- One row per answered question. Someone who answers none gets a single row
-- with question and answer empty, so the sign-up is not lost.
-- The question's wording is stored, so editing the form needs no schema change.
CREATE TABLE IF NOT EXISTS waitlist_answers (
  email      TEXT NOT NULL,
  age        INTEGER NOT NULL,
  gender     TEXT NOT NULL,
  question   TEXT,
  answer     TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (email, question)
);
