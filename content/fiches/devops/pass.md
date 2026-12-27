---
mot: PASS
titre: "Test réussi"
niveau: 1
voir_aussi: [OUTPUT, SCRIPT, TASK]
docs:
  - titre: "docs.junit.org – Test réussi"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Un test sans assertion peut passer sans rien vérifier."
    reponse: vrai
    explication: "Il protège contre les retours en arrière."
    phrase: "Résultat attendu obtenu."
  - affirmation: "Des tests verts prouvent qu'il n'y a aucun bug."
    reponse: faux
    explication: "Un test sans assertion passe toujours."
    phrase: "Des tests qui passent ne prouvent pas l'absence de bug."
---

## Définition

Un test **passe** quand le résultat obtenu est celui attendu. Il protège contre les retours en arrière.

## Analogie

La case cochée du contrôle.

## En pratique

```text
Tests: 12 passed, 0 failed
```

## Pièges courants

- Des tests qui passent ne prouvent pas l'absence de bug.
- Un test sans assertion passe toujours.

## À retenir

- Résultat attendu obtenu.
- Vert ne veut pas dire parfait.
