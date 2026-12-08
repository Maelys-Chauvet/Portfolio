# Design system · Portfolio Maëlys Chauvet

Référentiel des couleurs, typographies, espacements et composants du site. Tout vient de `style.css` / `style.min.css`. Pour changer une valeur du site, modifie la variable dans `:root`.

---

## 1. Principes

- **Ludique et clair** : fond blanc, accents roses, formes très arrondies.
- **Cadre noir flottant** : la page blanche "flotte" dans un cadre noir aux coins arrondis.
- **Pas de surcharge** : peu d'ombres, des aplats de couleur, des pastilles (pills).
- **Mouvement discret** : apparition au scroll, léger rebond, rotation lente de l'étoile.

---

## 2. Couleurs

### Palette du site

| Rôle | Variable | Valeur | Usage |
|---|---|---|---|
| Noir | `--noir` | `#262626` | Texte, cadre, footer |
| Rose | `--rose` | `#FF94FD` | Boutons, filtres actifs, focus, accents |
| Rose subtil | `--rose-subtil` | `rgba(255,148,253,0.15)` | Fonds très légers |
| Blanc | `--blanc` | `#FEFEFE` | Fond de page, tags, cartes |
| Gris | `--gris` | `#F4F4F4` | Cartes, filtres, bloc "À propos" |

### Couleurs ponctuelles (désormais des variables)

| Variable | Valeur | Usage |
|---|---|---|
| `--rose-tuile` | `#f3a6f1` | Fond des tuiles projets |
| `--rose-hover` | `#c93fc7` | Hover des liens (nav, mentions légales) |
| `--prune` / `--prune-clair` | `#5a2f59` / `#8a3f88` | Anciennement le dégradé de l'onglet "stage" (non utilisées aujourd'hui) |
| `--blob-1` / `--blob-2` / `--blob-3` | `rgb(255,148,253)` → `rgb(255,105,240)` → `rgb(238,130,238)` | Dégradé du blob (portrait en étoile) |
| `--noir-rgb`, `--rose-rgb`, `--blanc-rgb`, `--noir-pur-rgb` | triplets RGB | Pour les ombres et dégradés : `rgba(var(--noir-rgb), .12)` |
| `--masque` | `#000` | Masques en dégradé (opaque) |

### Palette par projet (exemple : Kiln Pottery)

Chaque page projet définit sa propre palette dans un bloc `:root`.

| Rôle | Variable | Valeur |
|---|---|---|
| Principal | `--projet-principal` | `#C85A32` |
| Clair | `--projet-clair` | `#F5EBE6` |
| Foncé | `--projet-fonce` | `#3D2314` |
| Accent | `--projet-accent` | `#E2845A` |

---

## 3. Typographie

| Rôle | Police | Graisses | Source |
|---|---|---|---|
| Titres | **LINE Seed JP** (`--police-titre`) | 700 | Google Fonts |
| Texte | **Roboto** (`--police-texte`) | 400, 500, 700 | Google Fonts |

Lien à mettre dans le `<head>` de chaque page :

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=LINE+Seed+JP:wght@700&family=Roboto:wght@400;500;700&display=swap">
```

### Échelle de tailles

| Élément | Taille |
|---|---|
| H1 page projet | `clamp(2.4rem, 4.5vw, 3.8rem)` |
| H2 "À propos" | `clamp(2rem, 4vw, 3rem)` |
| H2 footer | `clamp(1.8rem, 3.4vw, 2.6rem)` |
| H2 standard | `clamp(1.6rem, 2.6vw, 2.2rem)` |
| H2 page projet | `clamp(1.8rem, 3vw, 2.3rem)` |
| Chiffre d'étape (parcours) | `2.2rem` |
| Corps de texte | `0.9rem` (page projet : `0.98rem`) |
| Texte courant secondaire | `0.8rem` à `0.85rem` |
| Boutons, tags, petits textes | `0.65rem` à `0.78rem` |

- Interligne du corps : `1.5` (page projet : `1.75`). Titres : `1.1`.
- Les titres peuvent passer sur deux lignes (`text-wrap: balance`).

---

## 4. Espacements, formes et ombres

### Espacements

Le site n'a pas de variables d'espacement, mais voici les valeurs utilisées.

| Valeur | Usage |
|---|---|
| `8px` / `10px` | Écart entre filtres, boutons |
| `16px` | Écart entre tuiles |
| `24px` | Écart entre cartes (mobile), marge sous filtres |
| `32px` / `48px` | Écart entre colonnes, marge sous les en-têtes de section |
| `clamp(48px, 8vw, 80px)` | Padding vertical d'une section |
| `--cadre` : `14px` (`10px` sous 520px) | Épaisseur du cadre noir |
| `--marge` | `cadre + clamp(20px, 5vw, 64px)` : marge latérale |
| `--largeur-max` : `1100px` | Largeur max du contenu |

### Arrondis

| Valeur | Usage |
|---|---|
| `999px` | Boutons, filtres, tags, pastilles |
| `14px` | Encart "En ce moment", boutons réseaux (10px) |
| `18px` | Étapes du parcours |
| `20px` | Visuels et cartes des pages projet |
| `28px` | Tuiles projets, cadre (`--rayon-cadre`, 20px sous 520px) |
| `48px` | Grande carte "À propos" |

### Ombres

| Usage | Valeur |
|---|---|
| Page flottante | `0 20px 40px rgba(0,0,0,0.25)` |
| Encart | `0 14px 30px rgba(38,38,38,.15)` |
| Étapes du parcours | `0 10px 24px rgba(38,38,38,.12)` |
| Bouton au survol (hors section À propos) | `0 6px 16px rgba(255,148,253,.55)` |
| **Photos des pages projet** | **aucune** |

### Points de rupture

| Largeur | Changement |
|---|---|
| `860px` | Menu burger, colonnes empilées, cartes en grille |
| `520px` | Cadre plus fin, bento plus petit, textes réduits |

---

## 5. Composants

### Boutons

| Classe | Description |
|---|---|
| `.btn` | Pastille rose, texte `0.75rem` / 500. Au survol : monte de 2px + halo rose |
| `.btn` (tous les boutons) | Au survol : pas d'ombre, monte de 3px, fond rose → noir balayé de gauche à droite par l'étoile (`icon-etoile.svg`), texte blanc. Dans le footer (fond noir), le remplissage est blanc (`--btn-fill`) |
| `.btn--cv` | Bouton CV : même arrondi que les autres (`999px`), avec icône de téléchargement |
| `.btn--voir-plus` | Fond gris, texte gras, devient rose au survol |
| `.filtre` / `.filtre.is-actif` | Pastille grise, rose quand elle est active ou survolée |

### Navigation et cadre

| Classe | Description |
|---|---|
| `.cadre`, `.cache-haut`, `.cache-bas` | Cadre noir fixe autour de la page |
| `.nav` | Barre basique pleine largeur (dans le cadre noir), translucide avec flou (`backdrop-filter`), sans arrondi ni ombre ni voile blanc dessous. Mobile : hamburger à gauche, puis logo |
| `.burger` | Menu mobile (3 traits qui forment une croix à l'ouverture) |
| `.stage-onglet` | Onglet en bas de l'écran, noir uni (comme le cadre), texte blanc gras, annonce la recherche de stage |

### Contenu

| Classe | Description |
|---|---|
| `.blob` | Portrait masqué en forme d'étoile, fond dégradé rose |
| `.encart` | Petite carte blanche flottante ("En ce moment") |
| `.carte` | Carte compétence inclinée (`--rot`, `--dy`), se redresse et grossit au survol |
| `.tuile` (+ `--haute`, `--large`, `--grande`) ; ordre du HTML = placement : projets terminés au centre, projets en cours sur les côtés | Tuile du bento projets. `.tuile--img` ajoute une image de fond avec dégradé sombre |
| `.tuile__tag` | Pastille blanche de catégorie |
| `.tuile__badge` | Pastille noire « En cours » en haut à droite, pour les projets sans miniature (tuile rose sans `.tuile--img`) |
| `.etape` | Carte du parcours, légèrement inclinée, se redresse au survol |
| `.reseaux a` | Bouton carré réseau social, rose au survol |

### Pages projet

| Classe | Description |
|---|---|
| `.partie-badge` | Pastille "Partie 0X" ou catégorie |
| `.projet-infos` | Liste "Logiciels / Type / Réalisé en" |
| `.bento-v` | Carrousel vertical infini à deux colonnes, sens opposés, sans pause au survol |
| `.visuel-bloc` | Photo arrondie, sans ombre ni effet de survol |
| `.bilan-card` | Carte grise des résultats et apprentissages |
| `.liens-projet` | Boutons vers les publications (LinkedIn, Behance, Instagram) |
| `.palette` | Pastilles de couleurs d'un projet (Jelys, Tourly) |
| `.poster-bento-grid` / `.poster-card` (+ `--large`) | Galerie d'affiches de `projet-poster.html` : 3 colonnes, 2 sous 900px, 1 sous 600px |

### Pages annexes

| Fichier | Description |
|---|---|
| `mentions-legales.html`, `politique-confidentialite.html` | Carte blanche `.legal` sur fond noir |
| `404.html` | Grand "404" avec étoile qui tourne, boutons et liens de rebond |

---

## 6. Animations

| Nom | Effet | Durée |
|---|---|---|
| `.reveal` | Apparition + montée de 32px au scroll | `0.8s` |
| `entree-hero` | Zoom léger du titre d'accueil | `0.5s` |
| `tourne` | Rotation de l'étoile | `14s`, en boucle |
| `rebond` | Flèche d'accueil qui rebondit | `2s`, en boucle |
| `bento-monte` / `bento-descend` | Carrousel vertical des pages projet | `32s` / `38s`, en boucle |

Courbe utilisée pour les entrées : `cubic-bezier(.2, .8, .2, 1)`.

---

## 7. Accessibilité

- Contour de focus visible : `3px` rose, décalé de `3px` (`:focus-visible`).
- `prefers-reduced-motion` : toutes les animations et transitions sont coupées.
- `.visually-hidden` pour les textes réservés aux lecteurs d'écran (ex. H1 de l'accueil).
- Images décoratives : `alt=""`. Images de contenu : alt descriptif.
- Menu burger : `aria-expanded`, `aria-controls`, fermeture avec Échap.

---

## 8. Règles d'usage

1. Une nouvelle couleur passe d'abord par une variable dans `:root`.
2. Les boutons ont toujours des coins en pastille (`999px`), bouton CV compris.
3. Pas d'ombre sur les photos des pages projet.
4. Les titres peuvent faire deux lignes, le texte reste aligné à gauche en dessous.
5. Chaque page projet a sa palette `--projet-*` et garde la structure : en-tête, parties 01 à 04, bilan, liens.
6. Images : WebP, 480 px de large pour le carrousel et les miniatures, 1100 px pour les grands visuels.
7. Les styles des pages projet vivent dans `style.css` / `style.min.css`. Une page projet ne contient dans son `<style>` que son bloc `:root` de palette (plus, au besoin, une règle propre au projet).
8. Éléments identiques sur toutes les pages (projets, 404) : favicon `images/icons/favicon.svg`, menu à 5 liens (À propos, Compétences, Projets, Parcours, Contact), onglet stage, pied de page avec mentions légales et politique de confidentialité, `script.js`.
9. Arrondis imbriqués : rayon intérieur = rayon extérieur − marge (0 si le résultat est ≤ 0). Les pastilles (`999px`) sont exemptées. Ex. : badge « En cours » à 17px du bord d'une tuile à 28px.
10. Mobile : `overflow-x: clip` sur `html` et `body`, grilles en `minmax(0, 1fr)` (jamais `1fr` seul), titres avec `overflow-wrap: anywhere`, texte cliquable toujours sur une seule ligne (l'onglet stage a une version courte sous 700px).