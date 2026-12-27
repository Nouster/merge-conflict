---
mot: STAGING
titre: "Staging"
niveau: 1
voir_aussi: [SSH, APACHE, HEALTH]
docs:
  - titre: "GitHub Docs – Staging"
    url: https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments
defis:
  - affirmation: "Un staging doit ressembler à la production."
    reponse: vrai
    explication: "On y répète la livraison."
    phrase: "Proche de la prod."
  - affirmation: "Un staging très différent de la prod suffit à la rassurer."
    reponse: faux
    explication: "Y copier des données réelles expose des personnes."
    phrase: "Un staging différent de la prod rassure à tort."
---

## Définition

Le **staging** est un environnement proche de la prod pour valider une version. On y répète la livraison.

## Analogie

La répétition générale.

## En pratique

```yaml
environment: staging
```

## Pièges courants

- Un staging différent de la prod rassure à tort.
- Y copier des données réelles expose des personnes.

## À retenir

- Proche de la prod.
- Avant la mise en service.
