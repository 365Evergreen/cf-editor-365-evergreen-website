-- Seed data for local/remote D1.
-- Run with: npm run db:seed  (local)  or  npm run db:seed:remote

INSERT OR IGNORE INTO components (name, slug, description, content) VALUES
  ('Button', 'button', 'Versatile button with primary, secondary, and ghost variants in three sizes.', ''),
  ('Card', 'card', 'Container card with title, description, badge, and optional link.', ''),
  ('Input', 'input', 'Text input with label, placeholder, hint, and error states.', ''),
  ('Badge', 'badge', 'Compact status indicator in default, success, warning, error, and info variants.', ''),
  ('Alert', 'alert', 'Inline alert banner with info, success, warning, and error variants.', ''),
  ('Container', 'container', 'Width-constraining wrapper with sm, md, lg, and xl breakpoints.', ''),
  ('Stack', 'stack', 'Flexbox layout helper for vertical or horizontal spacing with configurable gaps.', ''),
  ('Grid', 'grid', 'CSS grid helper with 1–4 columns and responsive collapse on mobile.', ''),
  ('Avatar', 'avatar', 'Circular avatar showing an image or initials fallback in four sizes.', ''),
  ('Hero', 'hero', 'Centered hero section with title, subtitle, and action slot.', ''),
  ('Section', 'section', 'Page section with optional title, description, and bottom divider.', ''),
  ('Tag', 'tag', 'Removable tag pill with optional dismiss button.', '');

INSERT OR IGNORE INTO pages (name, slug, description, content) VALUES
  ('Home', 'home', 'Landing page composing the hero, feature cards, and CTA.', ''),
  ('About', 'about', 'About page with text content and image assets.', '');
