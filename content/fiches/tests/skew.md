---
mot: SKEW
titre: "Clock skew (décalage d'horloges)"
niveau: 2
voir_aussi: [DRIFT, TIMEOUT, DATE, UNSTABLE]
docs:
  - titre: "RFC 7519 – JSON Web Token"
    url: https://www.rfc-editor.org/rfc/rfc7519
defis:
  - affirmation: "Une tolérance énorme prolonge la vie d'un jeton expiré."
    reponse: vrai
    explication: "La marge doit rester petite."
    phrase: "Régler une tolérance énorme, qui prolonge la vie d'un jeton expiré."
  - affirmation: "Des horodatages de machines différentes se comparent à la seconde près sans risque."
    reponse: faux
    explication: "Les horloges peuvent différer."
    phrase: "Comparer à la seconde près des horodatages venus de machines différentes."
---

## Définition

Le clock skew est **l'écart entre les horloges de deux machines au même moment**. Il provoque des jetons jugés expirés ou pas encore valides, et des tests instables.

## Analogie

Deux amis dont les montres diffèrent de cinq minutes : chacun croit que l'autre est en retard.

## En pratique

```javascript
import { test, expect } from '@jest/globals';

const valide = (exp, maintenant, tolerance = 60) =>
  maintenant < exp + tolerance; // marge contre le skew

test('tolère 30 secondes de décalage', () => {
  expect(valide(1000, 1030)).toBe(true);
  expect(valide(1000, 1100)).toBe(false);
});
```

## Pièges courants

- Comparer à la seconde près des horodatages venus de machines différentes.
- Régler une tolérance énorme, qui prolonge la vie d'un jeton expiré.

## À retenir

- Skew : écart entre deux horloges.
- Une petite tolérance suffit.
