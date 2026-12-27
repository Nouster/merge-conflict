---
mot: SUMMARY
titre: "Summary (bilan)"
niveau: 1
voir_aussi: [REPORT, PASS, FAIL]
docs:
  - titre: "pytest – Managing output"
    url: https://docs.pytest.org/en/stable/how-to/output.html
defis:
  - affirmation: "Le bilan peut compter des tests ignorés."
    reponse: vrai
    explication: "pytest affiche `skipped`."
    phrase: "Le bilan résume réussites, échecs et tests ignorés."
  - affirmation: "Le bilan final contient toujours tout le détail d'un échec."
    reponse: faux
    explication: "La trace complète est affichée plus haut."
    phrase: "Chercher la cause complète dans le bilan : le détail est plus haut."
---

## Définition

Le **summary** est le **bilan affiché à la fin d'une exécution** de tests. Il compte les réussites, les échecs et les tests ignorés pour juger d'un coup d'œil.

## Analogie

Le tableau des scores à la fin d'un match.

## En pratique

```text
$ pytest -q
..F.s
=== short test summary info ===
FAILED test_calc.py::test_division - ZeroDivisionError
1 failed, 3 passed, 1 skipped in 0.04s
```

## Pièges courants

- Ne regarder que le nombre de réussites et ignorer les tests sautés.
- Chercher la cause complète dans le bilan : le détail est plus haut.

## À retenir

- Le bilan résume réussites, échecs et tests ignorés.
- Le détail d'un échec se trouve plus haut.
