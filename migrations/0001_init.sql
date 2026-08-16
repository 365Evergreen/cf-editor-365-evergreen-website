-- Migration: 0001_init.sql
-- Initial schema for the 365evergreen editor dev site.

-- Stores reusable components being developed for 365evergreen.com.
CREATE TABLE IF NOT EXISTS components (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL,
  slug        TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  content     TEXT NOT NULL DEFAULT '',
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_components_slug ON components(slug);

-- Stores page templates composed of components.
CREATE TABLE IF NOT EXISTS pages (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL,
  slug        TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  content     TEXT NOT NULL DEFAULT '',
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_pages_slug ON pages(slug);

-- Convenience view for the gallery (union of both tables with type label).
CREATE VIEW IF NOT EXISTS gallery_items AS
  SELECT name, slug, 'component' AS type, description FROM components
  UNION ALL
  SELECT name, slug, 'page' AS type, description FROM pages;
