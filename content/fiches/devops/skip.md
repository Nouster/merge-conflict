---
mot: SKIP
titre: "Saut d'étape"
niveau: 2
voir_aussi: [SCRIPT, TASK, BADGE]
docs:
  - titre: "GitHub Docs – Saut d'étape"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/expressions
defis:
  - affirmation: "Une étape sautée n'a rien vérifié."
    reponse: vrai
    explication: "**Sauter** une étape l'omet sans la compter en échec."
    phrase: "Omis, pas échoué."
  - affirmation: "Une étape sautée a réussi ses tests."
    reponse: faux
    explication: "Abuser du saut de CI laisse passer des erreurs."
    phrase: "Une étape sautée n'a rien vérifié."
---

## Définition

**Sauter** une étape l'omet sans la compter en échec.

## Analogie

Passer une case du formulaire.

## En pratique

```yaml
- run: ./publish.sh
  if: github.ref == 'refs/heads/main'   # sinon sautée
```

## Pièges courants

- Une étape sautée n'a rien vérifié.
- Abuser du saut de CI laisse passer des erreurs.

## À retenir

- Omis, pas échoué.
- Avec une condition.
