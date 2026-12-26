---
mot: TICK
titre: Tick (horloge simulée)
niveau: 2
voir_aussi: [SLEEP, WAIT, TIMEOUT]
docs:
  - titre: Node.js – Test runner
    url: https://nodejs.org/api/test.html
defis:
  - affirmation: "Avec une horloge simulée, avancer le temps remplace l'attente."
    reponse: vrai
    explication: "Les minuteries échues partent immédiatement."
    phrase: "Avancer l'horloge remplace l'attente."
  - affirmation: "Avancer les minuteries résout forcément toutes les promesses."
    reponse: faux
    explication: "Les promesses suivent une autre file."
    phrase: "Croire qu'avancer les minuteries résout aussi les promesses en attente."
---

## Définition

Un tick est **une avance commandée de l'horloge simulée** : les minuteries arrivées à échéance se déclenchent aussitôt. Le test n'attend plus le temps réel.

## Analogie

Tourner soi-même les aiguilles d'un réveil pour le faire sonner tout de suite.

## En pratique

```javascript
const test = require('node:test');
const assert = require('node:assert');

test('rappel après une seconde', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  let appels = 0;
  setTimeout(() => appels++, 1000);
  t.mock.timers.tick(1000); // avance l'horloge
  assert.strictEqual(appels, 1);
});
```

## Pièges courants

- Avancer l'horloge sans avoir activé les fausses minuteries.
- Croire qu'avancer les minuteries résout aussi les promesses en attente.

## À retenir

- Avancer l'horloge remplace l'attente.
- Le test devient rapide et déterministe.
