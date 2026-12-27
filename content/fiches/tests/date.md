---
mot: DATE
titre: "Date en JavaScript"
niveau: 2
voir_aussi: [FIXED, TICK, FAKE, FORMAT]
docs:
  - titre: "Jest – Timer Mocks"
    url: https://jestjs.io/docs/timer-mocks
defis:
  - affirmation: "`getMonth()` renvoie 0 pour janvier."
    reponse: vrai
    explication: "Les mois commencent à 0."
    phrase: "Oublier que `getMonth()` commence à 0."
  - affirmation: "Le fuseau de la machine n'influence jamais un test sur les dates."
    reponse: faux
    explication: "Les méthodes locales en dépendent."
    phrase: "Écrire un test qui dépend du fuseau de la machine."
---

## Définition

`Date` représente **un instant, stocké en millisecondes depuis 1970 (UTC)**. En test, les faux minuteurs de Jest permettent de choisir l'heure système.

## Analogie

Un tampon dateur qu'on règle à la main avant de tamponner.

## En pratique

```javascript
import { test, expect, jest } from '@jest/globals';

test('année courante figée', () => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date('2026-06-15T12:00:00Z')); // heure choisie
  expect(new Date().getUTCFullYear()).toBe(2026);
  jest.useRealTimers();
});
```

## Pièges courants

- Oublier que `getMonth()` commence à 0.
- Écrire un test qui dépend du fuseau de la machine.

## À retenir

- Figer l'heure avant de tester.
- Préférer l'UTC dans les assertions.
