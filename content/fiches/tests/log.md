---
mot: LOG
titre: "Log"
niveau: 1
voir_aussi: [CONSOLE, LOGGER, TRACE, WARN]
docs:
  - titre: "Javadoc – Logger"
    url: https://docs.oracle.com/en/java/javase/17/docs/api/java.logging/java/util/logging/Logger.html
defis:
  - affirmation: "Un log ne fait pas échouer un test."
    reponse: vrai
    explication: "Il ne fait qu'écrire un message."
    phrase: "Croire qu'un log vérifie quelque chose : il ne fait jamais échouer le test."
  - affirmation: "On peut sans risque écrire les mots de passe dans les logs."
    reponse: faux
    explication: "Les logs sont lus et conservés : aucun secret."
    phrase: "Écrire un mot de passe ou un jeton secret dans un log."
---

## Définition

Un log est **un message que le programme écrit pour garder la trace** de ce qu'il fait. Quand un test échoue, il aide à reconstituer les événements.

## Analogie

Le journal de bord d'un bateau : on y note chaque événement avec son heure.

## En pratique

```javascript
const { test, expect } = require('@jest/globals');

function payer(montant) {
  console.log('paiement de', montant); // trace écrite
  return montant > 0;
}

test('paiement', () => expect(payer(10)).toBe(true));
```

## Pièges courants

- Écrire un mot de passe ou un jeton secret dans un log.
- Croire qu'un log vérifie quelque chose : il ne fait jamais échouer le test.

## À retenir

- Un log raconte, il ne vérifie pas.
- Jamais de secret dans un log.
