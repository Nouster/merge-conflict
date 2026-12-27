---
mot: LIMIT
titre: Limite
niveau: 2
voir_aussi: [BOUNDARY, EDGE, RANGE, INVALID]
docs:
  - titre: jqwik – User Guide
    url: https://jqwik.net/docs/current/user-guide.html
defis:
  - affirmation: "Les erreurs de comparaison se cachent au voisinage de la limite."
    reponse: vrai
    explication: "C'est là que `<` et `<=` diffèrent."
    phrase: "Les erreurs de comparaison se cachent au voisinage de la limite."
  - affirmation: "Une valeur loin du seuil suffit à tester la comparaison."
    reponse: faux
    explication: "Elle ne distingue pas `<` de `<=`."
    phrase: "Tester seulement une valeur loin du seuil."
---

## Définition

Une limite est **la valeur où le comportement change**. On la teste juste avant, pile dessus et juste après, là où se cachent les erreurs de comparaison.

## Analogie

La barre de taille d'un manège : on vérifie avec un enfant pile à la hauteur.

## En pratique

```javascript
const assert = require('node:assert');

const accepte = (n) => n <= 10; // la limite est 10

assert.strictEqual(accepte(9), true);
assert.strictEqual(accepte(10), true);
assert.strictEqual(accepte(11), false);
```

## Pièges courants

- Tester seulement une valeur loin du seuil.
- Ne pas préciser si la valeur seuil est incluse.

## À retenir

- Les erreurs de comparaison se cachent au voisinage de la limite.
- Dire si le seuil est inclus.
