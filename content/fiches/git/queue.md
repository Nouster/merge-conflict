---
mot: "QUEUE"
titre: "File de fusion"
niveau: 2
voir_aussi: [MERGETRAIN, STRICT]
docs:
  - titre: "Documentation GitHub – File de fusion"
    url: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue
defis:
  - affirmation: "La file fusionne toutes les demandes en même temps sans test."
    reponse: faux
    explication: "Elle les teste dans l'ordre."
    phrase: "Oublier de déclencher la CI sur l'événement de la file."
  - affirmation: "Une demande en échec en sort."
    reponse: vrai
    explication: "Elle garde la branche principale verte."
    phrase: "Elle garde la branche principale verte."
---

## Définition

La **merge queue** fusionne les demandes **une par une, testées avec les précédentes**.

## Analogie

La file à la caisse, sans resquille.

## En pratique

```bash
gh pr merge 12 --auto
```

## Pièges courants

- Oublier de déclencher la CI sur l'événement de la file.
- Contourner la file pour aller plus vite.

## À retenir

- Elle garde la branche principale verte.
- Elle remplace les mises à jour à la main.
