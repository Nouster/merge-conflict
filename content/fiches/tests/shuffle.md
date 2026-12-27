---
mot: SHUFFLE
titre: Mélanger l'ordre des tests
niveau: 3
voir_aussi: [ORDER, SEED, RANDOM, ISOLATE]
docs:
  - titre: Vitest – Configuration
    url: https://vitest.dev/config/#sequence-shuffle
defis:
  - affirmation: "La même graine permet de rejouer le même ordre de tests."
    reponse: vrai
    explication: "Le tirage est déterministe."
    phrase: "La graine rend l'ordre reproductible."
  - affirmation: "Figer l'ordre des tests corrige leur dépendance."
    reponse: faux
    explication: "Il faut les isoler."
    phrase: "Corriger un échec en figeant l'ordre au lieu d'isoler les tests."
---

## Définition

Mélanger l'ordre **révèle les tests qui dépendent d'un état laissé par un autre**. Une graine permet de rejouer exactement le même ordre.

## Analogie

Battre les cartes avant de jouer, pour vérifier que rien ne tient à leur rangement.

## En pratique

```javascript
// vitest.config.js
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    sequence: { shuffle: true, seed: 42 }, // ordre aléatoire rejouable
  },
});
```

## Pièges courants

- Corriger un échec en figeant l'ordre au lieu d'isoler les tests.
- Perdre la graine d'une exécution rouge.

## À retenir

- Le mélange traque les dépendances entre tests.
- La graine rend l'ordre reproductible.
