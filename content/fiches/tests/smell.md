---
mot: SMELL
titre: "Code smell"
niveau: 3
voir_aussi: [REFACTOR, QUALITY, DESIGN, LINT]
docs:
  - titre: "Martin Fowler – Code Smell"
    url: https://martinfowler.com/bliki/CodeSmell.html
defis:
  - affirmation: "Les tests peuvent eux aussi présenter des odeurs."
    reponse: vrai
    explication: "Un setup géant en est une."
    phrase: "Les tests aussi ont leurs odeurs : setup géant, assertions absentes."
  - affirmation: "Une odeur est la preuve certaine d'un bug."
    reponse: faux
    explication: "C'est un indice à examiner."
    phrase: "Une odeur invite à examiner, elle ne prouve rien."
---

## Définition

Un **smell** est un **indice en surface d'un problème de conception**. Le code fonctionne, mais il sera plus difficile à comprendre et à modifier.

## Analogie

Une odeur de brûlé dans la cuisine : rien n'est forcément perdu, mais il faut aller voir.

## En pratique

```javascript
// odeur : deux scénarios et aucun nom clair
test('test1', () => {
  expect(total([1, 2])).toBe(3);
  expect(total([])).toBe(0);
});
```

## Pièges courants

- Traiter chaque signalement comme un bug urgent.
- Refactorer sans tests et changer le comportement.

## À retenir

- Une odeur invite à examiner, elle ne prouve rien.
- Les tests aussi ont leurs odeurs : setup géant, assertions absentes.
