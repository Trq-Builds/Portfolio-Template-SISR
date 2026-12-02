# `  ⚫  `︲`  ⚪  ` Portfolio-Template-SISR

<p align="center">
SPA Statique · Zéro Framework · Zéro Build
</p>

<p align="center">
  <img src="https://img.shields.io/badge/stack-HTML5%2FCSS3%2FJS_ES6+-informational?style=for-the-badge">
  <img src="https://img.shields.io/badge/hosting-Netlify_CDN-00C7B7?style=for-the-badge&logo=netlify">
  <img src="https://img.shields.io/badge/BTS_SIO-SISR_E5-8E95E1?style=for-the-badge">
  <img src="https://img.shields.io/badge/open--source-MIT-lightgrey?style=for-the-badge">
</p>

---

`  🌐  `︲**Démo Technique :** https://portfolio-template-sisr.netlify.app

> La démo publique doit être redéployée avec cette version. L'URL restera la même.

`  🟣  `︲**Fork base :** [codewithsadee/vcard-personal-portfolio](https://github.com/codewithsadee/vcard-personal-portfolio)

---

<img width="1024" height="576" alt="Aperçu du portfolio" src="https://github.com/user-attachments/assets/03b6c0f5-46a9-49fd-9835-0b95a1fc5433">

*Image générée par IA (Nano Banana - Gemini).*

---

## `  ⚫  `︲Présentation Générale & Objectifs

Template de portfolio personnel pour étudiant BTS SIO option SISR (Solutions d'Infrastructure, Systèmes et Réseaux), développé entièrement sans framework. Le projet sert trois objectifs distincts :

- **Vitrine professionnelle** : parcours, compétences, stages, certifications et productions techniques accessibles en un point unique.
- **Démonstration technique** : architecture SPA pilotée par les données, rendu DOM à la demande, thème dual-mode. Le code est la preuve de compétence.
- **Ressource pédagogique open-source** : chaque décision d'architecture est documentée pour qu'un étudiant SISR puisse reproduire, forker et adapter le projet dans le cadre de ses activités E4/E5.

Le projet n'embarque aucune dépendance runtime. Aucun `npm install` requis pour faire tourner le site. Un navigateur et un petit serveur HTTP local suffisent.

La template contient **7 sections** : À propos, Parcours, Stage, Certifications, Veille, Outils et Portfolio. La section Matériel de l'ancienne version a été retirée.

---

## `  ⚫  `︲Architecture & Stack Technique

### Vue d'ensemble

```text
┌──────────┐      ┌──────────┐      ┌──────────┐      ┌──────────┐
│ data.js  │ ───► │ main.js  │ ───► │   DOM    │ ◄─── │ style.css│
│  Model   │      │Controller│      │   View   │      │ (Design) │
└──────────┘      └──────────┘      └──────────┘      └──────────┘
```

`index.html` fournit le shell statique : sidebar, navbar vide, articles de sections, tab bar mobile, repli `<noscript>`. `main.js` hydrate les zones dynamiques au `DOMContentLoaded` à partir de `data.js`. Les sections sont ensuite remplies au premier affichage.

### Responsabilités des modules

| Fichier | Pattern | Responsabilité |
|---|---|---|
| `assets/js/data.js` | **Model** | Source de vérité unique : profil, parcours, stage, outils, certifications, veille et portfolio |
| `assets/js/main.js` | **Controller** | Rendu DOM, routage SPA, lazy rendering, filtres portfolio, thème dual-mode, gestion d'erreurs |
| `assets/js/theme-init.js` | **Bootstrap** | Applique le thème avant le premier paint, sans flash |
| `assets/css/style.css` | **View** | Tokens, layout, composants, responsive, thèmes clair/sombre |
| `index.html` | **Shell** | Structure statique, points d'ancrage, métadonnées SEO, repli sans JavaScript |

### Structure des fichiers

```text
Portfolio-Template-SISR-main/
├── index.html
├── README.md
├── LICENSE
├── netlify.toml
├── robots.txt
├── .gitignore
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── theme-init.js
    │   ├── main.js
    │   └── data.js
    ├── icons/
    │   └── sprite.svg              # 26 icônes, toutes utilisées
    ├── fonts/
    │   ├── poppins-300.woff2
    │   ├── poppins-400.woff2
    │   ├── poppins-500.woff2
    │   └── poppins-600.woff2
    └── images/
        ├── avatar.webp
        ├── favicon.ico
        └── placeholder.svg
```

### Patron architectural : Lazy Rendering

Les sections ne sont pas toutes rendues au chargement. `SECTION_RENDERERS` est un objet `id → fonction`. `RENDERED` et `RENDERING` sont deux `Set` : le premier mémorise les sections réussies, le second bloque les rendus concurrents.

```js
// Garde O(1) : aucune re-exécution, aucun double rendu
function renderSection(id) {
  if (RENDERED.has(id) || RENDERING.has(id)) return;

  const renderer = SECTION_RENDERERS[id];
  if (typeof renderer !== 'function') return;

  RENDERING.add(id);
  // ... rendu ...
  // En cas de succès : RENDERED.add(id) et RENDERING.delete(id)
}
```

La section demandée est rendue au chargement. Si le hash pointe vers une autre section, `about` est préchargé pour que la première visite soit instantanée. En cas d'erreur, un bloc « Contenu invalide. » est affiché ; le bouton « Réessayer » relance le rendu.

### Routage SPA

Le routage utilise trois mécanismes natifs :

- `history.pushState()` au clic sur une navigation ;
- `popstate` pour les boutons Retour / Avant ;
- `hashchange` pour les liens directs et les modifications manuelles du hash.

Les liens profonds (`#stage`, `#outils`, etc.) fonctionnent sans rechargement. Le titre du document change à chaque section.

### Infrastructure CSS

- **Custom Properties** : couleurs, rayons, ombres, espacements et timings passent par des tokens `--*`. Quelques tailles locales restent ponctuelles.
- **Dark Mode** : sélecteur `:root.dark-mode` unique. Le thème est porté par `<html>`, pas par `<body>`.
- **Animations** : `@keyframes fade` (opacity + translateY) uniquement, donc GPU-safe.
- **Typographie fluide** : `clamp(min, vw, max)` sur les titres, sans media query dédiée.
- **Responsive** : mobile-first avec paliers `480 / 580 / 768 / 900 / 1024 / 1250 px`.
- **Sidebar sticky** : `position: sticky; top: 60px` à partir de 1250 px, sans JavaScript.
- **Tab bar mobile** : barre fixe sous 768 px, 4 onglets principaux plus un menu « Plus ».

### Infrastructure de déploiement (pertinent SISR)

```text
Poste local
│
├── Édition VSCodium / VS Code
├── Prévisualisation : extension Live Server (méthode recommandée)
│     Note : les modules ES6 (import/export) nécessitent un serveur HTTP local
│            pour contourner la restriction CORS sur file://
│            → Live Server, npx serve . ou python -m http.server
│
└── Git Push ──► GitHub (dépôt source, versioning)
                    │
                    └──► Netlify (drag & drop, CLI ou import Git)
                              │
                              ├── CDN global
                              ├── HTTPS automatique
                              └── URL : https://votre-pseudo.netlify.app
```

**Protocole de déploiement actuel** : manuel par drag & drop, ou import Git. Aucun pipeline CI/CD n'est défini dans le dépôt : le déploiement reste une action intentionnelle.

---

## `  ⚪  `︲Fonctionnalités Phares

### Routage SPA sans framework

Navigation entre 7 sections sans rechargement de page. L'historique est géré avec `pushState`, `popstate` et `hashchange`. Les liens directs et les boutons Retour / Avant restaurent la bonne section.

### Système de thème dual-mode

Persistance via `localStorage`. Le script `theme-init.js` s'exécute avant le CSS et applique la classe `dark-mode` sur `<html>`. Au premier chargement, `prefers-color-scheme` est respecté. Le thème est porté par `:root.dark-mode` : surfaces, ombres et `color-scheme` suivent, sans duplication structurelle.

### Tab bar mobile

Sous 768 px, une barre fixe propose 4 onglets principaux et un menu « Plus » pour les 3 sections secondaires. `aria-expanded` est synchronisé, et le menu se ferme avec `Échap`, un clic extérieur ou la sélection d'un lien.

### Filtres Portfolio

Filtrage par catégorie via les attributs `data-filter` et `data-category`. Les catégories sont dédupliquées à partir de `portfolioData`. L'apparition des cartes utilise l'animation `fade` (`transform` + `opacity`), pas de `scaleUp`.

### Sécurité & accessibilité

- CSP stricte et en-têtes Netlify : HSTS, COOP, CORP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, `X-Permitted-Cross-Domain-Policies`, `X-DNS-Prefetch-Control`.
- Aucun script inline : `theme-init.js` est un fichier local séparé.
- `escapeHTML()` échappe les champs éditoriaux ; `safeUrl()` limite les liens à `http(s)`, `mailto`, ancres et chemins locaux.
- Lien d'évitement, focus visible, `aria-current`, `aria-expanded`, `aria-pressed`, `prefers-reduced-motion` et repli `<noscript>`.
- Aucun cache applicatif explicite : pas de service worker, pas de `Cache-Control` dans `netlify.toml`.

---

## `  ⚫  `︲Guide de Déploiement et Configuration

### Prérequis

| Outil | Rôle | Requis |
|---|---|---|
| Navigateur moderne | Prévisualisation locale | Oui |
| Git | Versioning et push GitHub | Recommandé |
| Node.js (optionnel) | Serveur local HTTP alternatif | Optionnel |
| Compte GitHub | Hébergement du code source | Recommandé |
| Compte Netlify (gratuit) | Déploiement CDN HTTPS | Oui pour publier |

> **Note SISR** : Git n'est pas obligatoire pour démarrer. Le code source est directement téléchargeable depuis la page **Releases** du projet. Git devient utile pour versionner vos modifications et publier via GitHub.

### 1. Récupérer le code source

**Méthode A — Téléchargement direct depuis les Releases (sans Git)**

Rendez-vous sur la page **Releases** du dépôt GitHub, téléchargez l'archive au format de votre choix, puis extrayez-la dans le dossier de votre choix :

| Format | Extraction |
|---|---|
| `.zip` | Extraction native Windows / macOS / Linux |
| `.tar.gz` | `tar -xzf portfolio-template-sisr.tar.gz` |
| `.7z` | 7-Zip (Windows) ou `7z x portfolio-template-sisr.7z` |

**Méthode B — Clone Git**

```bash
git clone https://github.com/votre-pseudo/portfolio-template-sisr.git
cd portfolio-template-sisr
```

### 2. Visualiser en local

> **Méthode la plus simple : extension Live Server sur VSCodium.**
> Ouvrir le dossier du projet dans VSCodium → clic droit sur `index.html` → **Open with Live Server**. Le navigateur s'ouvre et se rafraîchit à chaque sauvegarde.

**Pourquoi un serveur local ?** Les modules ES6 natifs (`import` / `export`) sont bloqués par la politique CORS des navigateurs lorsque la page est ouverte en `file://`. Live Server contourne cette restriction.

```bash
# Alternative A — Node.js disponible
npx serve .
# → http://localhost:3000

# Alternative B — Python disponible
python -m http.server 8080
# → http://localhost:8080
```

### 3. Personnaliser le contenu

Le contenu éditorial est centralisé dans **`assets/js/data.js`**. `main.js` n'a pas besoin d'être modifié pour adapter le portfolio.

```text
data.js
├── profileData        → Nom, rôle, email, avatar, favicon, CV, liens sociaux
├── aboutData          → Tagline, stack, boutons CTA, cartes de présentation
├── resumeData         → Formation, expériences, compétences en pills avec niveau
├── stageData          → Stages, missions groupées et environnement technique
├── outilsData         → Catégories d'outils avec descriptions et liens
├── certificationsData → Certifications et badges (status, kind, logo)
├── veilleTopics       → Dossiers de veille
├── veilleSources      → Sources de veille avec favicon optionnel
└── portfolioData      → Projets avec image et icône optionnelles
```

Quelques éléments restent dans `index.html` et doivent être ajustés à la main :

- `<title>` et `<meta name="description">` ;
- `meta name="theme-color"` ;
- le nom/rôle de secours de la carte profil et l'avatar initial ;
- le texte de repli de la section À propos ;
- le bloc `<noscript>`.

`data.js` prend le relais dès que JavaScript est actif, mais il ne met pas à jour ces balises statiques.

Les champs marqués **optionnel** peuvent être vides ou absents. Les tableaux vides masquent leur bloc.

### 4. Remplacer les assets

```text
assets/
└── images/
    ├── avatar.webp     ← Photo de profil (WebP, 150×150 px minimum)
    ├── favicon.ico     ← Icône de l'onglet navigateur (.ico 32×32 px)
    └── placeholder.svg ← Image de repli automatique
```

`avatarDark` et `faviconDark` sont optionnels : s'ils sont renseignés dans `profileData`, ils remplacent l'avatar et le favicon en mode sombre.

### 5. Déployer sur Netlify

**Méthode manuelle (drag & drop)**

1. Se connecter sur [app.netlify.com](https://app.netlify.com).
2. Aller dans **Sites** → **Add new site** → **Deploy manually**.
3. Glisser-déposer le dossier racine du projet, celui qui contient `index.html`.
4. Netlify lit `netlify.toml` pour les en-têtes et publie le site.

**Méthode CLI (optionnelle)**

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir .
```

**Méthode Git**

1. Pousser le dépôt sur GitHub.
2. Sur Netlify, **Add new site** → **Import an existing project**.
3. Sélectionner le dépôt.
4. Laisser la commande de build vide et publier la racine.

Ne déposez pas un dossier `dist/` : la template n'en produit pas.

### 6. Vérifications avant release

- Aucun `package.json`, `dist/` ni `tests/` dans le dossier.
- `netlify.toml` ne contient aucun `Cache-Control`.
- Chaque symbole de `assets/icons/sprite.svg` est référencé par `data.js` ou `main.js`.
- Les 7 sections s'ouvrent sans erreur console, en clair et en sombre.
- Le contenu de `data.js`, du README et de `index.html` ne contient plus de données personnelles.

---

## `  ⚪  `︲Workflow OpenCode — Modifications sans terminal

> OpenCode est un agent de développement IA qui opère directement sur les fichiers du projet. Il permet de modifier, d'étendre et de déboguer le portfolio en langage naturel, sans manipuler le code manuellement.

### Setup minimal

1. Télécharger OpenCode depuis le site officiel et installer l'application correspondant au système d'exploitation.
2. Ouvrir le dossier du projet extrait depuis l'archive des Releases (`.zip`, `.7z` ou `.tar.gz`).
3. Aucune configuration supplémentaire n'est requise : OpenCode lit les fichiers du dossier ouvert.

### Exemples de requêtes

```text
# Ajouter un projet au portfolio
"Ajoute un projet dans portfolioData avec le titre 'Mise en place VLAN',
 la catégorie 'Réseau', l'image assets/images/projets/vlan.webp
 et le lien https://github.com/votre-pseudo/vlan-project"

# Modifier le profil
"Remplace le nom dans profileData par 'Jean Dupont' et l'email
 par jean.dupont@exemple.com"

# Ajouter une certification
"Ajoute une certification obtenue dans certificationsData :
 nom 'Cisco CCNA', émetteur 'Cisco', date '2025',
 description 'Certification réseau niveau associé'"

# Ajouter un sujet de veille
"Ajoute un sujet dans veilleTopics : tag 'Virtualisation', date '2026',
 name 'Proxmox VE', tech 'Hyperviseur', description '...',
 et lien https://www.proxmox.com"
```

### Règles à transmettre à OpenCode

Coller ces contraintes en début de session pour aligner l'agent avec l'architecture du projet :

```text
Règles du projet :
- Le contenu éditorial va dans assets/js/data.js. Les balises statiques
  (title, description, theme-color, noscript, repli À propos) restent dans index.html.
- Privilégier les tokens CSS --* pour les couleurs, espacements, rayons et ombres.
- Toute animation doit affecter uniquement transform et/ou opacity.
- Tout accès DOM doit être gardé par optional chaining (?.) ou un guard if.
- Ne pas ajouter de build, de package.json ni de dépendance runtime.
- Ne pas ajouter de script inline : la CSP stricte l'interdit.
- Avant d'ajouter une icône, vérifier qu'elle existe dans assets/icons/sprite.svg.
```

---

## `  ⚪  `︲Workflow Claude — Modifications et nouvelles fonctionnalités

> Claude peut être utilisé depuis [claude.ai](https://claude.ai) pour modifier le portfolio, intégrer de nouveaux projets ou implémenter de nouvelles fonctionnalités. La fonctionnalité **Projets** permet de connecter le dépôt GitHub à Claude et de lui fournir le contexte technique.

### Méthode : Claude Projects + connexion GitHub

1. Sur [claude.ai](https://claude.ai), aller dans **Projets** → **Nouveau projet**.
2. Nommer le projet, par exemple `Portfolio-Dev`.
3. Dans **Project Knowledge**, cliquer sur **+** → **GitHub**.
4. Authentifier le compte GitHub, puis connecter le dépôt du portfolio.

Cette connexion donne à Claude un accès en **lecture** aux fichiers du projet : `data.js`, `main.js`, `style.css`, `index.html`. Claude peut ainsi lire l'architecture sans qu'il soit nécessaire de coller chaque fichier.

> **Limitation — lecture seule** : Claude ne peut pas écrire directement dans le dépôt ni pousser de modifications. Les suggestions doivent être appliquées dans VSCodium, puis sauvegardées ; Live Server rafraîchit la page.

### Cas d'usage typiques

| Objectif | Instruction type |
|---|---|
| Ajouter un projet portfolio | « Ajoute un projet dans `portfolioData` : titre "Mise en place VLAN", catégorie "Réseau", image `assets/images/projets/vlan.webp`, lien GitHub. » |
| Ajouter une certification | « Ajoute une certification obtenue dans `certificationsData` : nom "Cisco CCNA", émetteur "Cisco", date "2025". » |
| Modifier le texte À propos | « Réécris `aboutData.tagline` et les cartes `aboutData.cards` avec ces informations : … » |
| Ajouter une compétence | « Ajoute "Virtualisation" dans `resumeData.skills[0].items` avec `level: "Intermédiaire"`. » |
| Implémenter une fonctionnalité | Décrire le comportement attendu ; Claude lit les fichiers concernés et retourne le delta à appliquer. |

### Règles à transmettre à Claude

```text
Règles du projet :
- Le contenu éditorial va dans assets/js/data.js. Les balises statiques
  (title, description, theme-color, noscript, repli À propos) restent dans index.html.
- Privilégier les tokens CSS --* pour les couleurs, espacements, rayons et ombres.
- Toute animation doit affecter uniquement transform et/ou opacity (GPU-safe).
- Tout accès DOM doit être gardé par optional chaining (?.) ou un guard if.
- Ne pas ajouter de build, de package.json ni de dépendance runtime.
- Ne pas ajouter de script inline : la CSP stricte l'interdit.
- Avant d'ajouter une icône, vérifier qu'elle existe dans assets/icons/sprite.svg.
```

---

## `  ⚫  `︲Stack & Outils

```text
Frontend    : HTML5 · CSS3 Custom Properties · JS ES6+ Modules (import/export natif)
Animations  : CSS @keyframes fade (transform + opacity, GPU-safe)
Icons       : sprite SVG local, 26 icônes Box Icons
Fonts       : Poppins auto-hébergée (300/400/500/600)
Hosting     : Netlify (drag & drop, CLI ou import Git · HTTPS · CDN Edge)
Versioning  : GitHub
Build       : aucun (zéro npm, zéro dist, zéro test npm)
Runtime     : aucune dépendance, aucun CDN, aucun Google Fonts
```

---

## `  ⚪  `︲Licence & Crédits

- **Licence :** MIT — voir [LICENSE](LICENSE).
- **Base d'origine :** [codewithsadee/vcard-personal-portfolio](https://github.com/codewithsadee/vcard-personal-portfolio).
- **Police :** Poppins, auto-hébergée.
- **Icônes :** sprite SVG local dérivé de Box Icons.
- **Image d'illustration :** générée par IA (Nano Banana - Gemini).

Fork, adaptation et redistribution libres. La mention des crédits est appréciée, non obligatoire.
