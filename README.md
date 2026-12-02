# `  ⚫  `︲`  ⚪  ` Portfolio-Template-SISR

<p align="center">
SPA statique · zéro build · zéro dépendance runtime
</p>

<p align="center">
  <img src="https://img.shields.io/badge/stack-HTML5%2FCSS3%2FJS_ES6+-informational?style=for-the-badge">
  <img src="https://img.shields.io/badge/hosting-Netlify_CDN-00C7B7?style=for-the-badge&logo=netlify">
  <img src="https://img.shields.io/badge/BTS_SIO-SISR_E5-8E95E1?style=for-the-badge">
  <img src="https://img.shields.io/badge/open--source-MIT-lightgrey?style=for-the-badge">
</p>

---

`  🌐  `︲**Démo :** à déployer — voir [Déploiement Netlify](#11-déploiement-netlify).

`  🟣  `︲**Fork base :** [codewithsadee/vcard-personal-portfolio](https://github.com/codewithsadee/vcard-personal-portfolio)

---

## Sommaire

1. [Présentation](#1-présentation)
2. [Contrat zéro build](#2-contrat-zéro-build)
3. [Démarrage local](#3-démarrage-local)
4. [Arborescence](#4-arborescence)
5. [Personnaliser le contenu](#5-personnaliser-le-contenu)
6. [Icônes](#6-icônes)
7. [Thème clair / sombre](#7-thème-clair--sombre)
8. [Navigation](#8-navigation)
9. [Accessibilité](#9-accessibilité)
10. [Sécurité](#10-sécurité)
11. [Déploiement Netlify](#11-déploiement-netlify)
12. [Migration v3 → v4](#12-migration-v3--v4)
13. [Licence et crédits](#13-licence-et-crédits)

---

## 1. Présentation

Template de portfolio personnel pour étudiant BTS SIO option SISR (Solutions d'Infrastructure, Systèmes et Réseaux), développé sans framework et sans étape de compilation.

Il sert trois objectifs :

- **vitrine professionnelle** : parcours, stages, certifications, veille, outils et projets ;
- **démonstration technique** : SPA pilotée par les données, rendu DOM à la demande, thème clair/sombre, routing par hash ;
- **ressource pédagogique** : une architecture lisible, commentée en français, que vous pouvez reprendre et adapter pour vos activités E4/E5.

Le site est une page unique. `index.html` fournit le squelette ; `assets/js/main.js` construit les sections à partir d'`assets/js/data.js`.

---

## 2. Contrat zéro build

- **Aucune installation n'est nécessaire** pour faire tourner le site.
- Aucun bundler, aucun `dist/`, aucune étape de compilation.
- Aucune dépendance runtime : pas de CDN, pas de Google Fonts, pas d'icônes distantes.
- Les polices Poppins et le sprite d'icônes sont auto-hébergés dans `assets/`.
- Aucun système de cache applicatif : pas de service worker, pas de `Cache-Control` explicite dans `netlify.toml`. Les assets suivent les règles par défaut de l'hébergeur.
- Le déploiement se fait en glissant-déposant le **dossier racine** sur Netlify.

---

## 3. Démarrage local

### Méthode recommandée : Live Server

1. Ouvrir le dossier du projet dans VSCodium ou VS Code.
2. Clic droit sur `index.html` → **Open with Live Server**.
3. Le navigateur s'ouvre et se rafraîchit à chaque sauvegarde.

Live Server est nécessaire parce que les modules ES natifs (`import` / `export`) sont bloqués par la politique CORS lorsque la page est ouverte en `file://`.

### Alternatives

```bash
# Python disponible
python -m http.server 8080
# → http://localhost:8080
```

---

## 4. Arborescence

```text
Portfolio-Template-SISR-main/
├── index.html                     # squelette HTML, sans script inline
├── README.md
├── LICENSE
├── netlify.toml                   # en-têtes HTTP + CSP, sans section de build
├── robots.txt
├── .gitignore
└── assets/
    ├── css/
    │   └── style.css              # tokens, layout, composants, responsive
    ├── js/
    │   ├── theme-init.js          # anti-FOUC, chargé avant le CSS
    │   ├── main.js                # rendu, routing, interactions
    │   └── data.js                # source unique du contenu
    ├── icons/
    │   └── sprite.svg             # sprite Box Icons local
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

Responsabilités :

| Fichier | Rôle |
|---|---|
| `index.html` | Structure, repli sans JavaScript, points d'ancrage du rendu |
| `assets/js/data.js` | **Tout** le contenu éditorial |
| `assets/js/main.js` | Renderers, routing, thème, erreurs, filtres |
| `assets/js/theme-init.js` | Applique le thème avant le premier paint |
| `assets/css/style.css` | Design system et responsive |

---

## 5. Personnaliser le contenu

Tout le contenu rendu par JavaScript est dans **`assets/js/data.js`**. Aucune modification de `main.js` n'est nécessaire pour adapter le portfolio.

### Ce qui reste dans index.html

Pour le référencement, les aperçus sociaux et les visiteurs sans JavaScript, ces éléments statiques doivent être édités dans `index.html` :

- `<title>` et `<meta name="description">` ;
- `meta name="theme-color"` ;
- le nom/rôle de secours de la carte profil et l'avatar initial ;
- le texte de repli de la section À propos ;
- le bloc `<noscript>`.

`data.js` prend le relais dès que JavaScript est actif, mais il ne met pas à jour ces balises statiques. Pour les aperçus sociaux, ajoutez vos balises Open Graph / Twitter dans `index.html` : elles ne sont pas générées par `data.js`.

Les champs marqués **optionnel** peuvent être vides ou absents. Les tableaux vides masquent leur bloc.

### `profileData`

| Champ | Rôle |
|---|---|
| `name` | Nom affiché dans la carte profil |
| `role` | Sous-titre (ex. « Étudiant BTS SIO SISR ») |
| `email` | Email cliquable ; vide = contact masqué |
| `avatar` | Avatar clair (chemin local) |
| `avatarDark` | Avatar sombre optionnel |
| `favicon` | Favicon clair |
| `faviconDark` | Favicon sombre optionnel |
| `cv` | Chemin du PDF ; vide = bouton CV masqué |
| `socials` | Tableau `{ icon, label, link }` |

### `aboutData`

| Champ | Rôle |
|---|---|
| `tagline` | Paragraphe d'accroche |
| `stack` | Pills de technologies |
| `ctas` | Boutons `{ label, href, icon, variant, download, external }` |
| `cards` | Trois cartes `{ icon, title, text }` |

### `resumeData`

- `education[]` : `{ school, subtitle, location, date, desc, tags }`
- `experience[]` : `{ title, subtitle, date, desc, tags }`
- `skills[]` : `{ key, label, items: [{ name, icon, level }] }`

### Stage

- `stageData[]` : `{ company, role, date, diploma, badge, missions: [{ category, icon, items }], techStack }`

### `outilsData`

```js
{
  title: "Catégorie",
  icon: "wrench",
  items: [
    {
      name: "Nom",
      badge: "Open-Source",     // optionnel
      icon: "code",
      description: "Description.",
      link: "https://exemple.com",
      image: ""                 // optionnel : bannière image
    }
  ]
}
```

### `certificationsData`

```js
{
  name: "Nom",
  issuer: "Organisme",
  logo: { type: "icon", icon: "certifications" }, // ou text / tool
  status: "obtenu",          // ou "en_cours"
  kind: "certification",     // ou "badge"
  date: "2026",
  description: "Description.",
  tags: ["Tag"],
  link: "https://exemple.com",
  linkLabel: "Voir le cours",
  badgeLink: "",             // optionnel
  badgeLinkLabel: "Voir le badge"
}
```

### Veille

- `veilleTopics[]` : `{ tag, date, name, tech, description, link }`
- `veilleSources[]` : `{ name, description, link, favicon }` — `favicon` vide = icône `rss`.

### `portfolioData`

```js
{
  title: "Projet",
  category: "Linux",
  desc: "Description.",
  tags: ["Debian", "Nginx"],
  link: "https://github.com/...",
  icon: "linux",       // optionnel
  image: ""            // optionnel : capture locale
}
```

Les filtres sont générés automatiquement : `Tout` + catégories dédupliquées dans l'ordre d'apparition.

---

## 6. Icônes

Les icônes sont des symboles SVG dans `assets/icons/sprite.svg`, référencés par `#bx-<nom>`.

- `main.js` utilise `_icon("nom")` pour produire `<svg><use href="...#bx-nom"/></svg>` ; `_icon("nom", true)` ajoute la classe `tool-svg` pour les icônes d'outils (30 px).
- Le sprite contient 26 symboles, tous utilisés : `user`, `formation`, `experience`, `certifications`, `rss`, `wrench`, `cpu`, `server`, `headset`, `code`, `documentation_et_organisation`, `logo-github`, `logo_mail`, `download`, `reseau_et_internet`, `intelligence_artificielle`, `windows`, `linux`, `virtu`, `shield`, `video`, `en_cours`, `chevron-down`, `x`, `open-outline`, `youtube`.
- Pour ajouter une icône, ajoutez un `<symbol id="bx-mon-icone" viewBox="0 0 24 24">…</symbol>` dans le sprite, puis utilisez `"mon-icone"` dans `data.js`.

Aucun cache explicite n'est configuré : après un redéploiement, les assets suivent les règles par défaut de l'hébergeur et du navigateur.

---

## 7. Thème clair / sombre

- `assets/js/theme-init.js` s'exécute **avant le CSS** : il lit `localStorage.theme` et applique `dark-mode` sur `<html>`.
- Au premier chargement, si aucune préférence n'est stockée, `prefers-color-scheme` est respecté.
- Le bouton `#themeToggle` bascule la classe, persiste le choix et met à jour `aria-pressed`.
- Le thème est porté par `:root.dark-mode` : la scrollbar, l'overscroll et `color-scheme` suivent.
- `avatarDark` et `faviconDark` sont optionnels : s'ils sont renseignés, ils remplacent l'avatar et le favicon en mode sombre.

Pour forcer le thème clair par défaut, remplacez la condition `prefers-color-scheme` par `false` dans `theme-init.js`.

---

## 8. Navigation

- Routing par hash : `#about`, `#resume`, `#stage`, `#certifications`, `#veille`, `#outils`, `#portfolio`.
- Les liens profonds fonctionnent : ouvrir `…/#stage` affiche directement la section Stage.
- Le bouton Retour / Avant du navigateur restaure la section via `popstate`.
- Le titre du document change à chaque section.
- Sur mobile (< 768 px), une tab bar fixe propose 4 onglets principaux et un menu « Plus ».
- Les sections sont rendues à la demande. Une erreur de données affiche « Contenu invalide. » et le détail « Vérifiez les données de cette section dans data.js… » ; une erreur de chargement asynchrone affiche « Impossible de charger cette section. » avec un bouton « Réessayer ».

Pour ajouter une section : ajoutez une entrée dans `SECTIONS` (`main.js`), un `article[data-page]` dans `index.html`, et un renderer dans `SECTION_RENDERERS`.

---

## 9. Accessibilité

- Lien d'évitement « Aller au contenu ».
- `:focus-visible` global sur les liens, boutons, `summary` et éléments tabbables.
- `aria-current="page"` sur la navigation active.
- `aria-expanded` synchronisé sur le menu « Plus ».
- `aria-pressed` synchronisé sur les filtres du portfolio et le bouton de thème.
- `prefers-reduced-motion` : animations et transitions coupées.
- Menu « Plus » fermable avec `Échap`, clic extérieur ou sélection d'un lien.
- Repli `<noscript>` lisible dans `index.html`.

---

## 10. Sécurité

- **CSP stricte** dans `netlify.toml` : `default-src 'self'` ; `script-src 'self'` ; `style-src 'self'` ; `img-src 'self'` ; `font-src 'self'` ; `connect-src 'self'` ; `object-src 'none'` ; `frame-ancestors 'none'` ; `base-uri 'self'` ; `form-action 'none'` ; `upgrade-insecure-requests`.
- Aucun script inline dans `index.html` : le thème est initialisé par `theme-init.js`, un fichier local.
- `escapeHTML()` échappe tous les champs éditoriaux.
- `safeUrl()` n'autorise que `http(s)`, `mailto`, les ancres et les chemins locaux ; `javascript:`, `data:` et `//` sont rejetés.
- Les images manquantes sont remplacées une seule fois par `assets/images/placeholder.svg`, sans requête externe.
- Aucun cache applicatif explicite : pas de service worker, pas de `Cache-Control` dans `netlify.toml` ; seuls les en-têtes HTTP (sécurité et indexation) sont conservés.
- En-têtes Netlify : `X-Robots-Tag`, HSTS, COOP, CORP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, `X-Permitted-Cross-Domain-Policies`, `X-DNS-Prefetch-Control`.

Après déploiement, vérifiez la CSP :

```bash
curl -I https://votre-site.netlify.app/
```

---

## 11. Déploiement Netlify

### Glisser-déposer

1. Se connecter sur [app.netlify.com](https://app.netlify.com).
2. **Sites** → **Add new site** → **Deploy manually**.
3. Glisser-déposer le **dossier racine** du projet (celui qui contient `index.html`).
4. Netlify lit `netlify.toml` pour les en-têtes et publie le site.

Ne déposez pas un dossier `dist/` : la template n'en produit pas.

### Via Git

1. Pousser le dépôt sur GitHub.
2. Sur Netlify, **Add new site** → **Import an existing project**.
3. Sélectionner le dépôt, laisser la commande de build vide et publier la racine.

### Contrôles avant release

- Aucun `package.json`, `dist/` ni `tests/` dans le dossier.
- `netlify.toml` ne contient aucun `Cache-Control`.
- Chaque symbole de `assets/icons/sprite.svg` est référencé par `data.js` ou `main.js`.
- Les 7 sections s'ouvrent sans erreur console, en clair et en sombre.
- Le contenu de `data.js`, du README et de `index.html` ne contient plus de données personnelles.

### Vérifications

- Le déploiement passe en **Published**.
- `curl -I https://votre-site.netlify.app/` contient `Content-Security-Policy`, `Strict-Transport-Security`, `Cross-Origin-Opener-Policy`.
- Aucune requête vers un CDN dans l'onglet Réseau.
- Le mode sombre persiste après rechargement.

---

## 12. Migration v3 → v4

La v4 est une rupture de schéma. Table de correspondance :

| v3 | v4 |
|---|---|
| `profileData.avatar` (chaîne) | conservé ; `avatarDark` optionnel |
| `socials[].icon` Ionicons | nom de symbole sprite `#bx-*` |
| Ancien bloc `aboutData` | `tagline` + `stack` + `ctas` + `cards` |
| `resumeData.skills[].percent` | `skills[].items[].level` (pills) |
| `stageData[].missions` (chaînes) | groupes `{ category, icon, items }` |
| `stageData[].image` | supprimé (DA portfolio) |
| `outilsData[].items[].image` (accordéon) | `image` optionnelle en bannière |
| `certificationsData` catégories | liste plate + `status` + `kind` + `logo` |
| `veilleData` catégories | `veilleTopics` + `veilleSources` |
| `portfolioData[].image` obligatoire | `image` optionnelle ; `desc`, `tags`, `icon` ajoutés |
| Sidebar accordéon | sidebar toujours ouverte |
| Thème `body.dark-mode` | thème `:root.dark-mode` |
| 8 liens navbar mobile | tab bar 4 + « Plus » |
| Scripts inline | `theme-init.js` externe, CSP stricte |
| Google Fonts / unpkg Ionicons | Poppins + sprite locaux |

Pour migrer :

1. Copier vos anciennes données dans les nouveaux exports de `data.js`.
2. Remplacer les noms d'icônes Ionicons par les noms du sprite.
3. Convertir les missions de stage en groupes `{ category, icon, items }`.
4. Séparer `veilleData` en `veilleTopics` et `veilleSources`.

---

## 13. Licence et crédits

- **Licence :** MIT — voir [LICENSE](LICENSE).
- **Base d'origine :** [codewithsadee/vcard-personal-portfolio](https://github.com/codewithsadee/vcard-personal-portfolio).
- **Police :** Poppins, auto-hébergée.
- **Icônes :** sprite local dérivé de Box Icons.
