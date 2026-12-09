CREATE TABLE IF NOT EXISTS personal_stars (
  id TEXT PRIMARY KEY,
  nickname TEXT NOT NULL,
  score INTEGER NOT NULL CHECK(score BETWEEN 0 AND 10),
  placed INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS personal_stars_layer ON personal_stars (score DESC, placed ASC);
