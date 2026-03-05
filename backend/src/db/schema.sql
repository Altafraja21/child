CREATE TABLE IF NOT EXISTS parents (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS children (
  id UUID PRIMARY KEY,
  parent_id UUID REFERENCES parents(id),
  name TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS devices (
  id UUID PRIMARY KEY,
  child_id UUID REFERENCES children(id),
  device_name TEXT NOT NULL,
  platform TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS locations (
  id UUID PRIMARY KEY,
  child_id UUID REFERENCES children(id),
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  recorded_at TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS app_usage (
  id UUID PRIMARY KEY,
  child_id UUID REFERENCES children(id),
  app_package TEXT NOT NULL,
  duration_seconds INT NOT NULL,
  captured_at TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS risk_scores (
  id UUID PRIMARY KEY,
  child_id UUID REFERENCES children(id),
  score INT NOT NULL,
  reason TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS alerts (
  id UUID PRIMARY KEY,
  child_id UUID REFERENCES children(id),
  type TEXT NOT NULL,
  message TEXT NOT NULL,
  severity TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
