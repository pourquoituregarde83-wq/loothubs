DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS product_media;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS access_keys;

-- Chaque ligne = une clé d'accès (licence). La clé en clair n'est JAMAIS stockée,
-- seule son empreinte SHA-256 (key_hash) l'est. key_preview ne garde que les 4
-- derniers caractères, uniquement pour que l'admin puisse reconnaître une clé
-- dans la liste sans jamais revoir la valeur complète.
CREATE TABLE access_keys (
  id TEXT PRIMARY KEY,
  key_hash TEXT NOT NULL UNIQUE,
  key_preview TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  status TEXT NOT NULL DEFAULT 'unused' CHECK (status IN ('unused', 'used', 'revoked')),
  note TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  redeemed_at TEXT
);

CREATE TABLE categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE products (
  id TEXT PRIMARY KEY,
  category_id TEXT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  price_cents INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'draft')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE product_media (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('image', 'video')),
  url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE orders (
  id TEXT PRIMARY KEY,
  key_id TEXT NOT NULL REFERENCES access_keys(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  amount_cents INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'paid' CHECK (status IN ('paid', 'processing', 'refunded')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_media_product ON product_media(product_id);
CREATE INDEX idx_orders_key ON orders(key_id);
CREATE INDEX idx_access_keys_hash ON access_keys(key_hash);

INSERT INTO categories (id, name, slug) VALUES
  ('cat_scripts', 'Scripts', 'scripts'),
  ('cat_interfaces', 'Interfaces', 'interfaces'),
  ('cat_systemes', 'Systèmes', 'systemes'),
  ('cat_comptes', 'Comptes', 'comptes'),
  ('cat_templates', 'Templates', 'templates');

-- Clé admin : seule son empreinte SHA-256 est stockée, jamais la valeur en clair.
-- Réutilisable indéfiniment (statut reste 'unused' pour rester valide à chaque connexion).
INSERT INTO access_keys (id, key_hash, key_preview, role, status, note) VALUES
  ('key_admin_root', '918b0d3cd9fb6886b2883ca6c48c3586065fe16e86c6ea29dce0aa18156e41a4', 'R8ER', 'admin', 'unused', 'Clé admin principale');
