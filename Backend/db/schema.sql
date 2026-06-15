-- Evangadi Forum - PostgreSQL schema
-- Run this once against your remote PostgreSQL database to create the tables.
--   psql "<your DATABASE_URL>" -f db/schema.sql

CREATE TABLE IF NOT EXISTS users (
  userid      SERIAL PRIMARY KEY,
  first_name  VARCHAR(50)  NOT NULL,
  last_name   VARCHAR(50)  NOT NULL,
  username    VARCHAR(50)  NOT NULL UNIQUE,
  email       VARCHAR(100) NOT NULL UNIQUE,
  password    VARCHAR(255) NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS questions (
  id          SERIAL PRIMARY KEY,
  questionid  VARCHAR(20)  NOT NULL UNIQUE,
  userid      INTEGER      NOT NULL REFERENCES users(userid) ON DELETE CASCADE,
  title       VARCHAR(255) NOT NULL,
  description TEXT         NOT NULL,
  tag         VARCHAR(50),
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS answers (
  answerid    SERIAL PRIMARY KEY,
  questionid  VARCHAR(20) NOT NULL REFERENCES questions(questionid) ON DELETE CASCADE,
  userid      INTEGER     NOT NULL REFERENCES users(userid) ON DELETE CASCADE,
  answer      TEXT        NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_questions_userid ON questions(userid);
CREATE INDEX IF NOT EXISTS idx_answers_questionid ON answers(questionid);
CREATE INDEX IF NOT EXISTS idx_answers_userid ON answers(userid);
