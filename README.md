# design-system

Le design system de TEMPO, partagé par `web` (React) et `mobile` (React Native) : tokens, typos, logos, icônes, assets d'app et composants.

Les règles de marque et les composants sont documentés dans le [Storybook](https://cpe-5irc.github.io/design-system/), généré depuis ce dépôt. Les maquettes des apps sont dans le fichier Figma de l'équipe et reprennent les mêmes tokens.

## Installer

```bash
pnpm add @cpe-5irc-tempo/design-system
```

Web : `pnpm add lucide-react`. Mobile : `pnpm add lucide-react-native react-native-svg`.

## Utiliser

Web :

```tsx
import '@cpe-5irc-tempo/design-system/css/fonts.css';
import '@cpe-5irc-tempo/design-system/css/tokens.css';
import { Icon, Logo } from '@cpe-5irc-tempo/design-system/web';

<Logo height={32} />
<Icon name="roadworks" label="Travaux" />
```

Les couleurs, espacements, rayons, ombres et durées sont des variables CSS (`var(--color-signal)`, `var(--space-4)`…). Le thème Nuit s'active avec `data-theme="dark"` sur un parent. Les styles de texte sont des classes (`text-title`, `text-body`…).

Mobile (Expo) :

```tsx
import { useFonts } from 'expo-font';
import { fonts, Icon, Mark } from '@cpe-5irc-tempo/design-system/native';
import { color, fontFace, space } from '@cpe-5irc-tempo/design-system/tokens';

const [loaded] = useFonts(fonts);
<Text style={{ fontFamily: fontFace('display', 800), color: color.light.ink }}>18 min</Text>
<Mark height={24} dot={color.light.amber} />
```

Les assets d'app (`assets/app`) se branchent dans `app.json` : `icon.png`, `adaptive-icon.png` et `monochrome-icon.png` (fond `#00C48C`), `splash-icon.png`.

## Organisation

```
assets/              fichiers livrés tels quels
  app/               icônes d'app, écran de lancement, favicon (générés)
  fonts/             Gabarito, Figtree, DM Mono : TTF (natif), WOFF2 (web), licence OFL
  logos/             logotype et symbole en SVG (générés)
src/
  shared/            ce qui ne dépend d'aucune plateforme
    tokens/          une catégorie par fichier : couleurs, typos, espaces…
    brand/           dessin du logo et du symbole
    icons/           noms des icônes et icônes maison
  web/               React pour le navigateur
    index.ts         ce qu'exporte @cpe-5irc-tempo/design-system/web
    components/      un dossier par composant, avec son test
    brand/, icons/   rendu du logo, correspondance avec lucide-react
  native/            React Native, même organisation que web/
    index.ts         ce qu'exporte @cpe-5irc-tempo/design-system/native
    fonts.ts         fichiers de police pour expo-font
scripts/             génération du CSS et des assets
docs/                pages de marque du Storybook
.storybook/          configuration et thème du Storybook
test/native/         remplace react-native-svg dans les tests natifs
```

`web/` et `native/` n'importent jamais l'un de l'autre : ils ne partagent que `shared/`. Les deux ont les mêmes composants, sous les mêmes noms.

## Ajouter

- **Un token** : l'ajouter dans le fichier de sa catégorie sous `src/shared/tokens/`. Le CSS se régénère au build.
- **Une icône Lucide** : son nom dans `src/shared/icons/names.ts`, puis la même ligne dans `src/web/icons/registry.ts` et `src/native/icons/registry.ts`. Le typage refuse un registre incomplet.
- **Une icône maison** : un fichier dans `src/shared/icons/custom/`, dessiné selon le [guide Lucide](https://lucide.dev/guide/design/icon-design-guide) (grille 24, trait 2), puis comme ci-dessus.
- **Un composant** : un dossier `src/web/components/<nom>/` avec `<nom>.tsx` et `<nom>.test.tsx`, le même dans `src/native/components/`, puis une ligne dans chaque `index.ts`.
- **Un changement de logo ou de couleur de marque** : `pnpm assets` régénère `assets/logos` et `assets/app`.

## Storybook

La marque et les composants sont documentés dans Storybook, publié à chaque merge sur https://cpe-5irc.github.io/design-system/.

- `docs/brand/` : une page MDX par sujet de marque (logo, couleurs, motion, voix…). Les blocs qu'elles utilisent sont dans `docs/blocks/` et ne partent pas dans le paquet.
- `<composant>.stories.tsx`, à côté de chaque composant web et natif. Les composants natifs s'affichent dans le navigateur grâce à React Native Web.

```bash
pnpm storybook     # http://localhost:6006
```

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

Monter la version dans `package.json`, merger, puis pousser un tag `v<version>` : le workflow `release` publie sur npm par [Trusted Publishing](https://docs.npmjs.com/trusted-publishers), sans jeton.
