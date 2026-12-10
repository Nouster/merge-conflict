---
mot: APPROBATION
titre: Approbation
niveau: 3
voir_aussi: [VALIDEUR, RELECTURE, ATLANTIS]
docs:
  - titre: GitHub – Environnements de déploiement
    url: https://docs.github.com/fr/actions/managing-workflow-runs-and-deployments/managing-deployments/managing-environments-for-deployment
defis:
  - affirmation: "Une approbation peut être donnée par l'auteur du changement."
    reponse: faux
    explication: "Il faut une autre personne."
    phrase: "Approuver par habitude sans lire le plan."
  - affirmation: "Un environnement GitHub peut exiger une approbation avant chaque déploiement."
    reponse: vrai
    explication: "Le pipeline attend."
    phrase: "Elle vient d'une autre personne que l'auteur."
---

## Définition

Une **approbation** est le **feu vert** explicite d'une personne habilitée avant d'appliquer un changement sensible. Le pipeline **attend** ce feu vert, et l'outil garde une trace de qui a approuvé.

## Analogie

La signature du responsable au bas d'un bon de commande.

## En pratique

```yaml
jobs:
  appliquer:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - run: terraform apply -auto-approve tfplan
```

## Pièges courants

- Approuver par habitude sans lire le plan.
- Laisser l'auteur approuver son propre changement.

## À retenir

- Une approbation est un feu vert humain avant d'appliquer.
- Elle vient d'une autre personne que l'auteur.
