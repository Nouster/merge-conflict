---
mot: "MERGEQUEUE"
titre: "Merge queue"
niveau: 3
voir_aussi: [CHECK, BYPASS]
docs:
  - titre: "Documentation GitHub – Merge queue"
    url: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue
defis:
  - affirmation: "La file fusionne sans relancer la CI."
    reponse: faux
    explication: "Elle la relance sur l'état combiné."
    phrase: "Oublier l'événement `merge_group` dans les workflows requis."
  - affirmation: "Un échec retire la demande de la file."
    reponse: vrai
    explication: "Chaque demande est testée sur le futur état de la branche."
    phrase: "Chaque demande est testée sur le futur état de la branche."
---

## Définition

La **merge queue** teste chaque demande **avec celles qui la précèdent** avant de fusionner.

## Analogie

Une file à la douane, contrôlée dans l'ordre.

## En pratique

```bash
gh pr merge 12 --auto
```

## Pièges courants

- Oublier l'événement `merge_group` dans les workflows requis.
- Mettre des tests instables dans la file.

## À retenir

- Chaque demande est testée sur le futur état de la branche.
- La file fusionne dans l'ordre.
