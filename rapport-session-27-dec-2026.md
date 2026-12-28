# Rapport de session — HeadToHeadTools — 27 décembre 2026

## Ce qui a été fait

### 1. Suppression article LionDesk (suite session précédente)
- Article `liondesk-vs-wise-agent` supprimé (page, hub, articles.ts, resources, traductions FR/ES/PT/DE)
- LionDesk arrêté en septembre 2025 par Lone Wolf Technologies
- Build + push `bcd8d2a`

### 2. PDF Lead Magnet FR
- `10-Outils-IA-Agents-Immobiliers-2027.pdf` hébergé dans `public/downloads/`
- Système `downloadUrl` amélioré : supporte maintenant `Record<string, string>` pour URLs par locale
- Lead magnet visible sur les pages FR (source: `lead-magnet-fr`) et EN (source: `lead-magnet`)

### 3. Livre AI Express — support multi-locale
- Type `ResourceBook` étendu avec `asinByLocale` pour ASINs par langue
- Livre RE visible sur EN (ASIN B0GY1LMFQM) et FR (ASIN B0HJDN4Y2Q) avec les bons liens Amazon
- Pages ES/PT/DE affichent "coming soon" pour le livre et le PDF

### 4. Cinq articles comparatifs immobilier FR (25 pages)
Tous en 5 langues (EN + FR/ES/PT/DE), avec promos livre FR dans les traductions FR :

| # | Article | Mots EN | Angle |
|---|---------|---------|-------|
| 1 | `hektor-vs-apimo` | ~2800 | Agence indépendante vs international/prestige |
| 2 | `hektor-vs-modelo` | ~2500 | Indépendant vs réseau de mandataires |
| 3 | `sellsy-vs-pipedrive-immobilier` | ~2600 | CRM français tout-en-un vs pipeline international |
| 4 | `monday-crm-vs-hubspot-immobilier` | ~2500 | Flexibilité workflows vs marketing automation |
| 5 | `meilleurs-logiciels-immobiliers-france-2027` | ~3000 | Top 10 roundup par profil d'agent |

### 5. Prix vérifiés (sources décembre 2026)
- **Hektor** : 79 € HT/mois (La Boîte Immo)
- **Apimo** : Starter 59 €/mois, CRM AI 89 €/mois, CRM AI+ 139 €/mois (Apiwork)
- **Modelo** : sur devis (Septeo, ex-Netty)
- **Sellsy** : Essentials 25 €, Advanced 50 €, Enterprise 100 €/utilisateur/mois
- **Pipedrive** : Lite 14 €, Growth 39 €, Premium 59 €, Ultimate 79 €/utilisateur/mois
- **Monday CRM** : à partir de 12 €/utilisateur/mois
- **HubSpot** : gratuit (2 utilisateurs), Starter 90 €/mois

### 6. État actuel du secteur Real Estate
- **13 articles** au total (8 existants EN + 5 nouveaux FR-first)
- Tous en 5 langues
- Livre et PDF lead magnet disponibles en EN et FR
- Liens affiliés Monday.com (https://try.monday.com/CRM_1w0mxpc12h3d-8divxd) intégrables

## Ce qui reste à faire
- Ajouter les liens affiliés Monday.com dans les articles sellsy-vs-pipedrive et monday-vs-hubspot
- Candidater aux programmes d'affiliation Sellsy, HubSpot, Odoo
- Créer les articles pour les autres secteurs (HR, Telehealth, Accounting, etc.)
- Ajouter les PDF lead magnets pour chaque nouveau secteur
- Remplir les `tools: []` dans les fichiers resources des nouveaux secteurs

## Décisions prises
- Articles FR-first : rédigés avec des références au marché français (loi Hoguet, carte T, SeLoger, LeBonCoin, Bien'ici, facturation électronique 2026)
- Sellsy et Pipedrive positionnés comme CRM généralistes (pas immobilier) — les articles précisent qu'aucun ne remplace un logiciel métier
- Roundup couvre 5 logiciels métier + 5 généralistes avec verdicts par profil (solo, agence, réseau, promoteur)

## Build & Deploy
- Build : ✅ Réussi
- Push : ✅ `8cb8db9` sur main
- Vercel : auto-deploy en cours
