CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  links JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_profiles_slug ON profiles (slug);

INSERT INTO profiles (id, display_name, slug, links, created_at)
VALUES (
  'a0000000-0000-0000-0000-000000000001',
  'Demo User',
  'demo',
  '[
    {"title": "My Portfolio", "url": "https://tiffanyarnold.github.io/"},
    {"title": "My LinkedIn", "url": "https://www.linkedin.com/in/tiffanyoarnold/"},
    {"title": "My YouTube Channel", "url": "https://www.youtube.com/@NewFans"},
    {"title": "GitHub Projects", "url": "https://github.com/tiffanyarnold"},
    {"title": "Contact Me", "url": "https://pursuit-core.slack.com/team/U01F534E27P"}
  ]'::jsonb,
  NOW()
)
ON CONFLICT (slug) DO NOTHING;
