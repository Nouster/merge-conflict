---
mot: CRON
titre: Cron
niveau: 1
voir_aussi: [SCHEDULE, DECLENCHEUR, WORKFLOW]
docs:
  - titre: "GitHub Docs – Events : schedule"
    url: https://docs.github.com/en/actions/writing-workflows/choosing-when-your-workflow-runs/events-that-trigger-workflows#schedule
defis:
  - affirmation: "Sur GitHub Actions, l'heure d'une expression cron est l'heure de Paris."
    reponse: faux
    explication: "C'est l'heure UTC."
    phrase: "Oublier que GitHub compte en UTC : 6 h UTC, c'est 7 h ou 8 h à Paris."
  - affirmation: "Une expression cron compte cinq champs."
    reponse: vrai
    explication: "Minute, heure, jour du mois, mois, jour de la semaine."
    phrase: "Une expression cron compte cinq champs."
---

## Définition

Une expression **cron** décrit un horaire en **cinq champs** : minute, heure, jour du mois, mois et jour de la semaine. `0 6 * * 1` veut dire « chaque lundi à 6 h ». L'outil vient d'Unix.

## Analogie

Le réveil programmé d'un téléphone : tous les lundis à 6 h.

## En pratique

```yaml
on:
  schedule:
    - cron: '0 6 * * 1'    # lundi, 6 h UTC
```

## Pièges courants

- Oublier que GitHub compte en UTC : 6 h UTC, c'est 7 h ou 8 h à Paris.
- Oublier les guillemets : `*` a un sens spécial en YAML.

## À retenir

- Une expression cron compte cinq champs.
- `* * * * *` veut dire « chaque minute ».
