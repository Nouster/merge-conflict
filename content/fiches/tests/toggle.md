---
mot: TOGGLE
titre: Toggle (interrupteur de fonctionnalité)
niveau: 2
voir_aussi: [FLAG, ENV, CONFIG]
docs:
  - titre: Martin Fowler – Feature Toggles
    url: https://martinfowler.com/articles/feature-toggles.html
defis:
  - affirmation: "Les deux positions d'un interrupteur doivent être testées."
    reponse: vrai
    explication: "La production peut revenir à l'ancienne."
    phrase: "Les deux positions d'un interrupteur doivent être testées."
  - affirmation: "Un interrupteur inutile peut rester pour toujours sans coût."
    reponse: faux
    explication: "Il ajoute des chemins à maintenir."
    phrase: "Garder des interrupteurs morts pendant des années."
---

## Définition

Un toggle **active ou coupe un comportement sans redéployer**. Il permet de livrer du code inachevé, mais chaque position doit être testée.

## Analogie

L'interrupteur d'une pièce en travaux : le câblage est là, la lumière reste éteinte.

## En pratique

```javascript
const assert = require('node:assert');

const prix = (toggles) => (toggles.promo ? 80 : 100);

for (const [promo, attendu] of [[true, 80], [false, 100]]) {
  assert.strictEqual(prix({ promo }), attendu); // les deux positions
}
```

## Pièges courants

- Ne tester que la position activée.
- Garder des interrupteurs morts pendant des années.

## À retenir

- Les deux positions d'un interrupteur doivent être testées.
- Retirer le toggle devenu inutile.
