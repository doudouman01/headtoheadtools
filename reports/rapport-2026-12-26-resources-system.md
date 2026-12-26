# Rapport de Session — HeadToHeadTools
## 26 décembre 2026 — Système Resources + Email Capture

---

## Ce qui a été fait

### 1. Système de capture d'emails (Supabase → Brevo)

| Composant | Fichier | Statut |
|-----------|---------|--------|
| API Route POST /api/leads | src/app/api/leads/route.ts | ✅ Créé |
| Composant LeadCaptureForm | src/components/resources/LeadCaptureForm.tsx | ✅ Créé |
| SQL table Supabase | supabase-setup.sql | ✅ Créé |
| Dépendance @supabase/supabase-js | package.json | ✅ Installé |
| .env.example | .env.example | ✅ Créé |

**Fonctionnement :**
- Le formulaire capture l'email → POST /api/leads
- L'API insère dans Supabase (table `leads`) avec upsert
- L'API synchronise avec Brevo (liste par secteur)
- Si le PDF existe → lien de téléchargement après submit
- Si pas de PDF → message "Guide coming soon!"
- Traduit en 5 langues (EN/FR/ES/PT/DE)

**⚠️ EN ATTENTE : Variables d'environnement Vercel**
Xavier doit ajouter dans Vercel → Settings → Environment Variables :
- `SUPABASE_URL` (app.supabase.com → Settings → API)
- `SUPABASE_ANON_KEY` (même page)
- `SUPABASE_SERVICE_KEY` (même page)
- `BREVO_API_KEY` (app.brevo.com → Paramètres → SMTP & API → Clés API)

Et exécuter le SQL dans Supabase → SQL Editor.

### 2. PDF Lead Magnet Legal

- Fichier : `public/downloads/10-AI-Tools-Every-Lawyer-Should-Use-2027.pdf`
- Intégré sur `/resources/legal` avec LeadCaptureForm
- Status lead magnet passé de "coming-soon" à "active"
- Formulaire visible en 5 langues

### 3. Related Comparisons Legal mis à jour

7 articles maintenant listés sur `/resources/legal` :
1. Clio vs PracticePanther
2. MyCase vs Clio
3. Smokeball vs PracticePanther
4. LawPay vs Zola Suite
5. CASEpeer vs Filevine
6. Rocket Matter vs CosmoLex
7. Best Legal Software

### 4. Pages Resources — 9 nouveaux secteurs

| Secteur | Slug | Livre EN | Articles liés | Statut |
|---------|------|----------|---------------|--------|
| Real Estate | real-estate | ✅ Active (B0GY1LMFQM) | 4 | Active |
| HR Professionals | hr-payroll | ✅ Active (B0HQYF99Q2) | 4 | Active |
| Healthcare/Nursing | telehealth | ✅ Active (B0HS2FLDKQ) | 4 | Active |
| Accounting/Finance | accounting | ✅ Active (B0HNNXQQ5Y) | 4 | Active |
| Coaching | coaches | 🔲 Coming Soon | 4 | Partiel |
| Insurance | insurance | 🔲 Coming Soon | 0 | Coming Soon |
| Sales | sales | 🔲 Coming Soon | 0 | Coming Soon |
| Restaurants | restaurants | 🔲 Coming Soon | 4 | Partiel |
| E-Commerce | ecommerce | 🔲 Coming Soon | 4 | Partiel |

### 5. Page index /resources améliorée

- Badge "Coming Soon" pour les secteurs sans contenu actif
- Compteur d'articles comparatifs (au lieu de "0 tools")
- Compteur de guides actifs
- Mis à jour en 5 langues (EN/FR/ES/PT/DE)

---

## Fichiers créés/modifiés

**Nouveaux fichiers (16) :**
- `src/app/api/leads/route.ts`
- `src/components/resources/LeadCaptureForm.tsx`
- `src/data/resources/real-estate.ts`
- `src/data/resources/hr.ts`
- `src/data/resources/telehealth.ts`
- `src/data/resources/accounting.ts`
- `src/data/resources/coaching.ts`
- `src/data/resources/insurance.ts`
- `src/data/resources/sales.ts`
- `src/data/resources/restaurants.ts`
- `src/data/resources/ecommerce.ts`
- `public/downloads/10-AI-Tools-Every-Lawyer-Should-Use-2027.pdf`
- `supabase-setup.sql`
- `.env.example`

**Fichiers modifiés (8) :**
- `src/data/resources/legal.ts` — 7 related articles + lead magnet actif
- `src/data/resources/index.ts` — 10 secteurs importés
- `src/lib/resources.ts` — ajout downloadUrl et guideName au type
- `src/components/resources/ResourcePage.tsx` — intégration LeadCaptureForm
- `src/app/resources/page.tsx` — badges + compteurs
- `src/app/{fr,es,pt,de}/resources/page.tsx` — même mise à jour

---

## Décisions prises

1. **Healthcare = Telehealth** : le livre Nurses est placé sous le secteur telehealth existant
2. **Accounting + Financial Advisors** : fusionnés sous le secteur accounting existant
3. **Tools vides** : tous les secteurs ont tools: [] (en attente d'affiliations)
4. **Mapping Brevo** : list IDs 11-22 pré-assignés par secteur (à créer dans Brevo quand nécessaire)
5. **API graceful degradation** : si Supabase ou Brevo pas configuré, l'API ne plante pas

---

## Ce qui reste à faire

### Pour Xavier (actions manuelles)
- 🔲 Ajouter les 4 variables d'environnement dans Vercel
- 🔲 Exécuter le SQL dans Supabase SQL Editor
- 🔲 Créer la liste H2H_LEGAL_LEADS (ID #11) dans Brevo
- 🔲 Tester le formulaire sur /resources/legal

### Pour le site
- 🔲 Ajouter les couvertures de livres pour real-estate, hr, telehealth, accounting (images manquantes)
- 🔲 Écrire les livres EN pour coaching, insurance, sales, restaurants, ecommerce
- 🔲 Créer les PDF lead magnets pour chaque secteur
- 🔲 S'affilier aux outils SaaS pour remplir les sections tools
- 🔲 Créer les vidéos Tool Face-Off pour chaque secteur

---

## Build & Deploy

- ✅ Build Next.js : 1199 pages statiques, 0 erreurs
- ✅ Git commit + push réussi
- ✅ Vercel auto-deploy en cours
