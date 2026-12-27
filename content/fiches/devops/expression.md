---
mot: EXPRESSION
titre: "Expression d'Actions"
niveau: 3
voir_aussi: [CONTEXT, INDENT, NEVER]
docs:
  - titre: "GitHub Docs – Expression d'Actions"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/expressions
defis:
  - affirmation: "Une expression d'Actions est évaluée par la CI."
    reponse: vrai
    explication: "Une **expression** calcule une valeur avec des contextes, des opérateurs et des fonctions."
    phrase: "Évaluée par la CI."
  - affirmation: "Une expression d'Actions est exécutée par bash."
    reponse: faux
    explication: "Une faute de nom donne une valeur vide sans erreur."
    phrase: "Une expression n'est pas du shell : elle est évaluée avant."
---

## Définition

Une **expression** calcule une valeur avec des contextes, des opérateurs et des fonctions.

## Analogie

Une formule de tableur.

## En pratique

```yaml
if: ${{ github.ref == 'refs/heads/main' }}
```

## Pièges courants

- Une expression n'est pas du shell : elle est évaluée avant.
- Une faute de nom donne une valeur vide sans erreur.

## À retenir

- Évaluée par la CI.
- Dans `if` ou `env`.
