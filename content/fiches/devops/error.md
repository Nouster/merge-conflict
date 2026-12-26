---
mot: ERROR
titre: "Niveau ERROR"
niveau: 1
voir_aussi: [PIPELINE, SHELL, TEST]
docs:
  - titre: "GitHub Docs – Niveau ERROR"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands
defis:
  - affirmation: "Un message d'erreur doit donner du contexte."
    reponse: vrai
    explication: "Il doit donner assez de contexte pour agir."
    phrase: "Une opération a échoué."
  - affirmation: "Tout événement doit être journalisé en erreur."
    reponse: faux
    explication: "Un message « ça a planté » n'aide personne."
    phrase: "Tout n'est pas une erreur : un abus du niveau masque les vraies."
---

## Définition

Le niveau **error** signale une opération qui a échoué. Il doit donner assez de contexte pour agir.

## Analogie

Le voyant rouge du tableau de bord.

## En pratique

```bash
echo "::error file=app.js::Total négatif"   # annotation
```

## Pièges courants

- Tout n'est pas une erreur : un abus du niveau masque les vraies.
- Un message « ça a planté » n'aide personne.

## À retenir

- Une opération a échoué.
- Avec du contexte.
