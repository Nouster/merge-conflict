---
mot: SNAPSHOT
titre: Test de snapshot
niveau: 3
voir_aussi: [GOLDEN, VISUEL, ATTENDU]
docs:
  - titre: Jest – Snapshot Testing
    url: https://jestjs.io/docs/snapshot-testing
defis:
  - affirmation: "On peut accepter un nouveau snapshot sans le relire."
    reponse: faux
    explication: "On risque de valider un bug."
    phrase: "Un nouveau snapshot se relit avant d'être accepté."
  - affirmation: "Le premier passage enregistre le snapshot ; les suivants comparent."
    reponse: vrai
    explication: "L'écart fait échouer le test."
    phrase: "Le premier passage enregistre ; les suivants comparent."
---

## Définition

Un **test de snapshot** enregistre la sortie d'un code (JSON, HTML, texte) au **premier passage**, puis **compare** chaque nouvelle sortie à cet instantané. Tout écart fait échouer le test : soit un bug, soit un changement voulu à **relire** puis accepter.

## Analogie

Une photo de la pièce avant de partir : au retour, on compare pour voir ce qui a bougé.

## En pratique

```javascript
// Jest : le premier passage enregistre la sortie, les suivants la comparent
const { formaterFacture } = require("./facture");

test("facture formatée", () => {
  expect(formaterFacture({ total: 42 })).toMatchSnapshot();
});
```

## Pièges courants

- Accepter un nouveau snapshot sans le relire : on valide un bug.
- Faire des snapshots énormes que personne ne relit.

## À retenir

- Un nouveau snapshot se relit avant d'être accepté.
- Le premier passage enregistre ; les suivants comparent.
