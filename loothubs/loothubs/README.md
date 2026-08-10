# LootHubs

Site premium pour la marque LootHubs — Next.js (export statique) + Cloudflare Pages Functions
comme backend (base de données D1, stockage de fichiers R2).

## Stack

- **Next.js 16** (App Router, export statique) — TypeScript, Tailwind CSS v4, Framer Motion, Lucide
- **Cloudflare Pages Functions** — API serverless (dossier `functions/`)
- **Cloudflare D1** — base de données SQL (clés d'accès, catégories, produits, commandes)
- **Cloudflare R2** — stockage des images et vidéos de produits

## Structure

```
app/          Pages Next.js (marketing, connexion, dashboard client, admin)
components/   Composants React réutilisables
functions/    API backend (Pages Functions) — clés d'accès, catégories, produits, upload, commandes
db/           Schéma SQL de la base D1
lib/          Client API et utilitaires côté frontend
```

## Système de connexion par clé

Il n'y a **pas de compte email/mot de passe**. L'accès au site fonctionne par clés uniques :

- Chaque clé n'est jamais stockée en clair, seulement son empreinte (hash SHA-256) — même en cas
  de fuite de la base de données, les clés ne peuvent pas être retrouvées.
- **Clé admin** : intégrée directement dans `db/schema.sql` (sous forme de hash uniquement).
  Réutilisable indéfiniment, jamais affichée nulle part sur le site.
- **Clés clients** : générées depuis le panneau `/admin/keys`. Chaque clé n'est utilisable
  qu'une seule fois — dès qu'un client s'en sert pour se connecter, elle devient invalide pour
  quiconque d'autre. Une fois connecté, le client reste connecté (cookie de session), il n'a
  plus besoin de ressaisir sa clé.
- Les clés générées ne sont affichées qu'**une seule fois**, au moment de leur création dans le
  panneau admin — copiez-les immédiatement pour les transmettre au client.

## Mise en place du backend (à faire une seule fois)

### 1. Créer la base de données D1

```bash
npx wrangler d1 create loothubs-db
```

Copiez le `database_id` renvoyé et collez-le dans `wrangler.toml` à la place de
`REPLACE_WITH_YOUR_DATABASE_ID`.

### 2. Appliquer le schéma à la base distante

```bash
npx wrangler d1 execute loothubs-db --remote --file=db/schema.sql
```

Cette étape crée aussi automatiquement la clé admin (fournie par vous précédemment, jamais
stockée en clair).

### 3. Créer le bucket R2 pour les images/vidéos

```bash
npx wrangler r2 bucket create loothubs-media
```

### 4. Définir le secret JWT

```bash
npx wrangler pages secret put JWT_SECRET
```

Une chaîne aléatoire longue (ex. générée avec `openssl rand -hex 32`), sert à signer les
sessions de connexion.

Cette commande demande d'avoir déjà créé le projet Pages (voir déploiement ci-dessous) — à
exécuter donc après le premier `wrangler pages deploy`.

## Développement local avec le backend

Le développement se fait avec `wrangler pages dev` (pas `next dev`), pour que l'API et la base
de données locales fonctionnent :

```bash
npm run build
npx wrangler d1 execute loothubs-db --local --file=db/schema.sql
npx wrangler pages dev out --port 8788
```

Créez un fichier `.dev.vars` à la racine (non versionné) avec :

```
JWT_SECRET=un-secret-de-dev
```

## Déploiement sur Cloudflare Pages

```bash
npm run build
npx wrangler pages deploy out --project-name=loothubs
```

Après le premier déploiement, configurez les bindings D1 et R2 ainsi que le secret (étapes 1
à 4 ci-dessus) si ce n'est pas déjà fait, puis redéployez une fois :

```bash
npx wrangler pages deploy out --project-name=loothubs
```

## Se connecter en tant qu'admin

Allez sur `https://votre-site.pages.dev/login` et entrez votre clé admin. Vous serez redirigé
vers `/admin`, le panneau d'administration.

## Panneau admin (`/admin`)

- **Catégories** — créer/supprimer des catégories de produits
- **Produits** — créer/modifier/supprimer des produits : nom, catégorie, prix, description,
  statut (publié/brouillon), images et vidéos (upload direct vers R2)
- **Clés** — générer des clés d'accès à usage unique pour vos clients (en lot si besoin), voir
  leur statut (non utilisée / utilisée / révoquée), révoquer une clé non utilisée à tout moment

## Clients

Les visiteurs achètent (en dehors du site, ex. Discord/PayPal), reçoivent une clé générée
depuis `/admin/keys`, puis se connectent sur `/login` avec cette clé. Ils peuvent ensuite
acheter des produits depuis la boutique (`/shop`) et retrouver leurs achats dans leur tableau
de bord (`/dashboard`) et leurs commandes (`/orders`).

## Notes

- L'achat déclenche la création d'une commande réelle en base, mais il n'y a **pas de
  passerelle de paiement réelle** connectée (pas de Stripe/PayPal) — à ajouter si nécessaire.
- Les clés sont hashées (SHA-256) et les sessions utilisent des cookies httpOnly signés (JWT) ;
  aucune clé en clair n'est jamais stockée ni journalisée.
- Le site reste entièrement responsive et respecte `prefers-reduced-motion`.
