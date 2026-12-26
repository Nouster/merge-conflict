---
mot: "STEP"
titre: "Étape"
niveau: 1
voir_aussi: ["JOB", "ACTION"]
docs:
  - titre: "Documentation GitHub – Étape"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
defis:
  - affirmation: "Les étapes d'un job tournent en parallèle."
    reponse: faux
    explication: "Elles se suivent."
    phrase: "Croire qu'une étape ratée n'arrête rien."
  - affirmation: "Une étape lance `run` ou `uses`."
    reponse: vrai
    explication: "Les étapes s'exécutent dans l'ordre."
    phrase: "Les étapes s'exécutent dans l'ordre."
---

## Définition

Une **étape** (`step`) est **une commande ou une action** à l'intérieur d'un job.

## Analogie

Une ligne d'une recette.

## En pratique

```bash
echo "steps: - run: npm test"
```

## Pièges courants

- Croire qu'une étape ratée n'arrête rien.
- Faire des étapes fourre-tout illisibles.

## À retenir

- Les étapes s'exécutent dans l'ordre.
- Un échec arrête le job par défaut.
