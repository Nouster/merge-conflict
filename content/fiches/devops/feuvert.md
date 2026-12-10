---
mot: FEUVERT
titre: Feu vert (approbation)
niveau: 2
voir_aussi: [DEPLOIEMENT, JOB, LIVRAISON]
docs:
  - titre: GitHub Docs – Managing environments for deployment
    url: https://docs.github.com/en/actions/managing-workflow-runs-and-deployments/managing-deployments/managing-environments-for-deployment
defis:
  - affirmation: "Le feu vert humain remplace les tests automatiques."
    reponse: faux
    explication: "Il s'ajoute à eux."
    phrase: "Le feu vert s'ajoute aux tests automatiques, il ne les remplace pas."
  - affirmation: "Sur GitHub, un environnement protégé fait attendre le job."
    reponse: vrai
    explication: "Jusqu'à ce qu'un relecteur approuve."
    phrase: "Sur GitHub, un environnement protégé fait attendre le job."
---

## Définition

Le **feu vert** est une **validation humaine** dans la pipeline : le job de déploiement **attend** qu'une personne autorisée approuve. C'est ce qui distingue la livraison continue du déploiement continu.

## Analogie

La signature du chef de chantier avant de couler le béton.

## En pratique

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production   # relecteurs requis : le job attend
    steps:
      - run: ./deploy.sh
```

## Pièges courants

- Approuver sans regarder, par habitude.
- Une seule personne autorisée, en vacances le jour de la livraison.

## À retenir

- Sur GitHub, un environnement protégé fait attendre le job.
- Le feu vert s'ajoute aux tests automatiques, il ne les remplace pas.
