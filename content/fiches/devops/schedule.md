---
mot: SCHEDULE
titre: schedule (lancement planifié)
niveau: 1
voir_aussi: [CRON, DECLENCHEUR, WORKFLOW]
docs:
  - titre: "GitHub Docs – Events : schedule"
    url: https://docs.github.com/en/actions/writing-workflows/choosing-when-your-workflow-runs/events-that-trigger-workflows#schedule
defis:
  - affirmation: "Un workflow planifié démarre à la seconde près."
    reponse: faux
    explication: "GitHub peut le retarder aux heures chargées."
    phrase: "Compter sur une heure exacte : le lancement peut prendre du retard."
  - affirmation: "Un workflow planifié tourne sur la branche par défaut."
    reponse: vrai
    explication: "Pas sur la branche où on l'a modifié."
    phrase: "Un workflow planifié tourne sur la branche par défaut."
---

## Définition

`on: schedule` lance un workflow **à heure fixe**, sans push ni PR : un build de nuit, un nettoyage chaque semaine. L'horaire s'écrit avec une expression cron.

## Analogie

Le camion poubelle qui passe chaque mardi, qu'il y ait des sacs ou non.

## En pratique

```yaml
on:
  schedule:
    - cron: '30 2 * * *'   # chaque nuit à 2 h 30 UTC
  workflow_dispatch:       # et un bouton pour le lancer à la main
```

## Pièges courants

- Compter sur une heure exacte : le lancement peut prendre du retard.
- Oublier que GitHub coupe ces lancements sur un dépôt public inactif depuis 60 jours.

## À retenir

- `on: schedule` lance un workflow à heure fixe.
- Un workflow planifié tourne sur la branche par défaut.
