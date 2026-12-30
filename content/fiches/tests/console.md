---
mot: CONSOLE
titre: "Console"
niveau: 1
voir_aussi: [LOG, PRINT, OUTPUT, DEBUG]
docs:
  - titre: "MDN – API Console"
    url: https://developer.mozilla.org/en-US/docs/Web/API/console
defis:
  - affirmation: "Lire la console à l'œil ne remplace pas une assertion."
    reponse: vrai
    explication: "Seule l'assertion fait échouer le test toute seule."
    phrase: "Vérifier un résultat à l'œil dans la console au lieu d'écrire une assertion."
  - affirmation: "Plus un test affiche de messages, plus il est facile à lire."
    reponse: faux
    explication: "Les messages utiles se noient dans la masse."
    phrase: "Laisser des dizaines d'affichages : les messages utiles se noient."
---

## Définition

La console est **la zone de texte où un programme affiche ses messages**. Pendant les tests, on y lit les traces pour comprendre ce qui s'est passé.

## Analogie

Le tableau d'affichage d'un atelier : chacun y écrit ce qu'il est en train de faire.

## En pratique

```javascript
const { test, expect } = require('@jest/globals');

test('total', () => {
  const total = 2 + 3;
  console.log('total =', total); // s'affiche dans la console
  expect(total).toBe(5);
});
```

## Pièges courants

- Vérifier un résultat à l'œil dans la console au lieu d'écrire une assertion.
- Laisser des dizaines d'affichages : les messages utiles se noient.

## À retenir

- La console montre les messages du programme.
- Une assertion remplace la lecture à l'œil.
