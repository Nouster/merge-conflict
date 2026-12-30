---
mot: STORY
titre: "Story Storybook"
niveau: 3
voir_aussi: [SPEC, SCENARIO, EXAMPLE, SNAPSHOT]
docs:
  - titre: "Storybook – Writing stories"
    url: https://storybook.js.org/docs/writing-stories
defis:
  - affirmation: "La fonction `play` d'une story peut simuler des interactions."
    reponse: vrai
    explication: "Elle sert aux tests d'interaction."
    phrase: "La fonction `play` peut simuler des interactions."
  - affirmation: "Des données réelles d'API rendent une story plus stable."
    reponse: faux
    explication: "Elles la font varier."
    phrase: "Charger des données réelles d'une API dans la story : son rendu change sans cesse."
---

## Définition

Une story **décrit un état précis d'un composant d'interface**, avec ses propriétés. On peut la regarder, la documenter et la réutiliser comme point de départ d'un test.

## Analogie

Une fiche de mannequin : le même vêtement présenté dans une situation choisie.

## En pratique

```javascript
import { Liste } from './Liste';

export default { component: Liste };

// un état précis du composant
export const Vide = {
  args: { articles: [] },
};
```

## Pièges courants

- Charger des données réelles d'une API dans la story : son rendu change sans cesse.
- N'écrire que le cas nominal et oublier les états vide, erreur et chargement.

## À retenir

- Une story fige un état du composant.
- La fonction `play` peut simuler des interactions.
