# design-system

Le design system de TEMPO, partagé par `web` (React) et `mobile` (React Native) : tokens, typos, logos, icônes, assets d'app et composants.

La vitrine visuelle (règles de marque, exemples) est l'artefact « TEMPO » sur claude.ai. Ce dépôt en est la source de code.

## Installer

```bash
pnpm add @cpe-5irc/design-system
```

Web : `pnpm add lucide-react`. Mobile : `pnpm add lucide-react-native react-native-svg`.

## Utiliser

Web :

```tsx
import '@cpe-5irc/design-system/css/fonts.css';
import '@cpe-5irc/design-system/css/tokens.css';
import { Icon, Logo } from '@cpe-5irc/design-system/web';

<Logo height={32} />
<Icon name="roadworks" label="Travaux" />
```

Les couleurs, espacements, rayons, ombres et durées sont des variables CSS (`var(--color-signal)`, `var(--space-4)`…). Le thème Nuit s'active avec `data-theme="dark"` sur un parent. Les styles de texte sont des classes (`text-title`, `text-body`…).

Mobile (Expo) :

```tsx
import { useFonts } from 'expo-font';
import { fonts, Icon, Mark } from '@cpe-5irc/design-system/native';
import { color, fontFace, space } from '@cpe-5irc/design-system/tokens';

const [loaded] = useFonts(fonts);
<Text style={{ fontFamily: fontFace('display', 800), color: color.light.ink }}>18 min</Text>
<Mark height={24} dot={color.light.amber} />
```

Les assets d'app (`assets/app`) se branchent dans `app.json` : `icon.png`, `adaptive-icon.png` et `monochrome-icon.png` (fond `#00C48C`), `splash-icon.png`.

## Organisation

```
assets/            fichiers livrés tels quels
  app/             icônes d'app, écran de lancement, favicon (générés)
  fonts/           Gabarito, Figtree, DM Mono : TTF (natif), WOFF2 (web), licence OFL
  logos/           logotype et symbole en SVG (générés)
src/
  tokens/          une catégorie par fichier : couleurs, typos, espaces…
  brand/           dessin du logo et du symbole, et son rendu web et natif
  icons/           noms des icônes, correspondance avec Lucide, icônes maison
  fonts/           fichiers de police pour expo-font
  components/      un dossier par composant
  web.ts           ce qu'exporte @cpe-5irc/design-system/web
  native.ts        ce qu'exporte @cpe-5irc/design-system/native
scripts/           génération du CSS et des assets
```

Le code commun aux deux plateformes est dans un fichier `.ts` sans suffixe ; le code propre à une plateforme porte le suffixe `.web.tsx` ou `.native.tsx`, ses tests aussi.

## Ajouter

- **Un token** : l'ajouter dans le fichier de sa catégorie sous `src/tokens/`. Le CSS se régénère au build.
- **Une icône Lucide** : son nom dans `src/icons/names.ts`, puis la même ligne dans `registry.web.ts` et `registry.native.ts`. Le typage refuse un registre incomplet.
- **Une icône maison** : un fichier dans `src/icons/custom/`, dessiné selon le [guide Lucide](https://lucide.dev/guide/design/icon-design-guide) (grille 24, trait 2), puis comme ci-dessus.
- **Un composant** : un dossier `src/components/<nom>/` avec `<nom>.web.tsx`, `<nom>.native.tsx` et leurs tests, puis une ligne dans `web.ts` et `native.ts`.
- **Un changement de logo ou de couleur de marque** : `pnpm assets` régénère `assets/logos` et `assets/app`.

## Développer

```bash
pnpm install
pnpm test          # tous les tests
pnpm lint          # Biome
pnpm typecheck
pnpm build         # dist/
```

En CI, une PR ne lance que les tests touchés par son diff (`vitest --changed`).

## Publier

Monter la version dans `package.json`, merger, puis pousser un tag `v<version>` : le workflow `release` publie sur npm.
