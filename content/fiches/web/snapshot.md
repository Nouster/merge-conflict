---
mot: SNAPSHOT
titre: "Capture figée"
niveau: 3
voir_aussi: [LEAK]
docs:
  - titre: "Jest – Snapshot testing"
    url: https://jestjs.io/docs/snapshot-testing
defis:
  - affirmation: "Un snapshot fige un état pour le comparer plus tard et repérer une régression."
    reponse: vrai
    explication: "Le texte de la fiche le dit : Un snapshot fige un état pour le comparer plus tard et repérer une régression."
    phrase: "Un snapshot fige un état pour le comparer plus tard et repérer une régression."
  - affirmation: "Un snapshot garantit que le code métier est correct."
    reponse: faux
    explication: "Il prouve seulement que la sortie n'a pas changé, pas qu'elle est juste."
    phrase: "Penser qu'un snapshot prouve le comportement : il prouve seulement que la sortie n'a pas changé."
---

## Définition

Un **snapshot** est une copie figée d'un état à un instant donné : rendu attendu d'un composant dans les tests, ou image d'un volume pour le restaurer. On le compare ensuite à l'état réel pour détecter une régression.

## Analogie

Une photo de la pièce rangée : on compare la pièce plus tard et on voit ce qui a bougé.

## En pratique

```javascript
test("le titre s'affiche", () => {
  const html = rendreTitre("Bonjour");
  expect(html).toMatchSnapshot();
});
```

## Pièges courants

- Accepter un snapshot sans le relire : une régression validée devient la nouvelle référence.
- Penser qu'un snapshot prouve le comportement : il prouve seulement que la sortie n'a pas changé.

## À retenir

- Un snapshot fige un état pour le comparer plus tard et repérer une régression.
- Un snapshot ne valide pas un comportement : il détecte seulement un changement.
