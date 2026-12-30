---
mot: SUITES
titre: Test suites
niveau: 2
voir_aussi: [SUITE, DESCRIBE, SUMMARY]
docs:
  - titre: "Jest – Globals"
    url: https://jestjs.io/docs/api
defis:
  - affirmation: "Pour Jest, chaque fichier de test compte pour une suite."
    reponse: vrai
    explication: "Le bilan les compte ainsi."
    phrase: "Dans Jest, un fichier de test compte pour une suite."
  - affirmation: "Une suite peut dépendre de l'exécution d'une autre."
    reponse: faux
    explication: "L'ordre n'est pas garanti."
    phrase: "Les suites doivent rester indépendantes."
---

## Définition

Les **suites** sont des groupes de tests lancés et rapportés ensemble. Dans le bilan de Jest, la ligne « Test Suites » **compte les fichiers de test**, et la ligne « Tests » compte les cas.

## Analogie

Les chapitres d'un livre et leurs paragraphes : on compte les uns et les autres.

## En pratique

```text
 PASS  src/panier.test.js
 PASS  src/remise.test.js

Test Suites: 2 passed, 2 total     <- fichiers de test
Tests:       7 passed, 7 total     <- cas de test
```

## Pièges courants

- Confondre le nombre de suites et le nombre de tests.
- Compter sur l'ordre des suites : Jest les exécute en parallèle.

## À retenir

- Dans Jest, un fichier de test compte pour une suite.
- Les suites doivent rester indépendantes.
