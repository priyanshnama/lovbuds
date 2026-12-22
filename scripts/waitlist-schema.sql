-- Tables for the Cloudflare D1 database `lovbuds-waitlist`.
-- One row per person, plus one row per answered question (none if they skip all).
-- The question's wording is stored, so editing the form needs no schema change.
-- Deleting a person from `signups` also deletes their answers.
CREATE TABLE IF NOT EXISTS signups (
  email      TEXT PRIMARY KEY,
  age        INTEGER NOT NULL,
  gender     TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS signup_answers (
  email      TEXT NOT NULL REFERENCES signups (email) ON DELETE CASCADE DEFERRABLE INITIALLY DEFERRED,
  question   TEXT NOT NULL,
  answer     TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (email, question)
);
