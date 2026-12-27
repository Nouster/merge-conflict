---
mot: "MERGETRAIN"
titre: "Merge train"
niveau: 2
voir_aussi: [QUEUE, TRAIN]
docs:
  - titre: "Documentation GitLab – Merge train"
    url: https://docs.gitlab.com/ci/pipelines/merge_trains/
defis:
  - affirmation: "Un train teste chaque demande seule, sans les autres."
    reponse: faux
    explication: "Il les cumule."
    phrase: "Fusionner à la main en contournant le train."
  - affirmation: "Une demande en échec sort du train."
    reponse: vrai
    explication: "Chaque demande est testée avec les précédentes."
    phrase: "Chaque demande est testée avec les précédentes."
---

## Définition

Un **merge train** de GitLab **met les demandes en file** et teste chacune avec celles qui la précèdent.

## Analogie

Des wagons attelés, contrôlés dans l'ordre.

## En pratique

```bash
glab mr merge 12
```

## Pièges courants

- Fusionner à la main en contournant le train.
- Lancer le train avec des tests instables.

## À retenir

- Chaque demande est testée avec les précédentes.
- La branche cible reste verte.
