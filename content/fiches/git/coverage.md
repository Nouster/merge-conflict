---
mot: "COVERAGE"
titre: "Couverture de tests"
niveau: 2
voir_aussi: [LINTER, CHECKS]
docs:
  - titre: "Documentation GitLab – Couverture de tests"
    url: https://docs.gitlab.com/ci/testing/code_coverage/
defis:
  - affirmation: "Une couverture totale garantit un code sans bug."
    reponse: faux
    explication: "Elle ne vérifie pas la justesse."
    phrase: "Croire que 100 % prouve l'absence de bug."
  - affirmation: "Un badge peut afficher ce pourcentage."
    reponse: vrai
    explication: "C'est une part de code exécutée."
    phrase: "C'est une part de code exécutée."
---

## Définition

La **couverture** est la **part du code exécutée** pendant les tests.

## Analogie

La surface d'un mur déjà peinte.

## En pratique

```bash
npx c8 npm test
```

## Pièges courants

- Croire que 100 % prouve l'absence de bug.
- Écrire des tests sans vérification juste pour le chiffre.

## À retenir

- C'est une part de code exécutée.
- Elle montre surtout ce qui n'est pas testé.
