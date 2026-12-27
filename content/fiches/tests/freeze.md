---
mot: FREEZE
titre: "Freeze"
niveau: 3
voir_aussi: [DATE, NOW, FLAKY, FIXTURE]
docs:
  - titre: "MDN – Object.freeze()"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze
defis:
  - affirmation: "Figer l'horloge rend les tests sur les dates reproductibles."
    reponse: vrai
    explication: "La date ne dépend plus du jour d'exécution."
    phrase: "Figer le temps rend les dates prévisibles."
  - affirmation: "`Object.freeze` gèle aussi les objets imbriqués."
    reponse: faux
    explication: "Le gel est superficiel."
    phrase: "Croire que le gel atteint aussi les objets imbriqués."
---

## Définition

**freeze** signifie **figer une chose pour qu'elle ne change plus**. Un test fige un objet partagé, ou l'horloge, pour obtenir un résultat reproductible.

## Analogie

Une photo : la scène continue, mais l'image reste la même.

## En pratique

```javascript
test('la configuration ne change pas', () => {
  'use strict';
  const config = Object.freeze({ retries: 2 });
  expect(() => { config.retries = 3; }).toThrow(TypeError);
});
```

## Pièges courants

- Croire que le gel atteint aussi les objets imbriqués.
- Figer l'horloge et attendre qu'un minuteur avance tout seul.

## À retenir

- Hors mode strict, l'écriture est ignorée sans erreur.
- Figer le temps rend les dates prévisibles.
