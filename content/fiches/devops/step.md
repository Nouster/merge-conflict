---
mot: STEP
titre: "Étape"
niveau: 1
voir_aussi: [RELEASE, SUCCESS, AUTOMATION]
docs:
  - titre: "GitHub Docs – Étape"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
defis:
  - affirmation: "Les étapes d'un job s'exécutent dans l'ordre."
    reponse: vrai
    explication: "Elles s'exécutent dans l'ordre sur la même machine."
    phrase: "Unité d'un job."
  - affirmation: "Les étapes d'un job tournent en parallèle."
    reponse: faux
    explication: "Une étape sans nom est pénible à retrouver dans les logs."
    phrase: "Les étapes ne tournent pas en parallèle dans un job."
---

## Définition

Une **étape** est une commande ou une action d'un job. Elles s'exécutent dans l'ordre sur la même machine.

## Analogie

Une ligne de la recette.

## En pratique

```yaml
steps:
  - uses: actions/checkout@v4
  - run: npm ci        # étape suivante
```

## Pièges courants

- Les étapes ne tournent pas en parallèle dans un job.
- Une étape sans nom est pénible à retrouver dans les logs.

## À retenir

- Unité d'un job.
- Exécutée dans l'ordre.
