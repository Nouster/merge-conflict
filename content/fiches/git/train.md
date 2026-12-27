---
mot: "TRAIN"
titre: "Train de versions"
niveau: 2
voir_aussi: [CADENCE, QUEUE]
docs:
  - titre: "Documentation GitLab – Train de versions"
    url: https://docs.gitlab.com/ci/pipelines/merge_trains/
defis:
  - affirmation: "Un train de versions attend que tout soit fini."
    reponse: faux
    explication: "Il part à date fixe."
    phrase: "Retarder le départ pour un retardataire."
  - affirmation: "GitLab parle aussi de merge train."
    reponse: vrai
    explication: "Le départ est prévu à l'avance."
    phrase: "Le départ est prévu à l'avance."
---

## Définition

Un **train** embarque à **heure fixe** ce qui est prêt, ou enchaîne des demandes à tester.

## Analogie

Le train part à l'heure, avec ou sans toi.

## En pratique

```bash
gh release create v2024.1 --generate-notes
```

## Pièges courants

- Retarder le départ pour un retardataire.
- Embarquer du code pas prêt.

## À retenir

- Le départ est prévu à l'avance.
- Ce qui rate le train prend le suivant.
