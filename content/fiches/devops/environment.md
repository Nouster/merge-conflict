---
mot: ENVIRONMENT
titre: "Environnement de déploiement"
niveau: 3
voir_aussi: [SIGN, ATTEST, LEADTIME]
docs:
  - titre: "GitHub Docs – Environnement de déploiement"
    url: https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments
defis:
  - affirmation: "Chaque environnement a sa configuration."
    reponse: vrai
    explication: "Un **environnement** est un contexte où tourne l'application, avec sa configuration et ses règles."
    phrase: "Dev, recette, prod."
  - affirmation: "Tous les environnements partagent à coup sûr les mêmes réglages."
    reponse: faux
    explication: "Partager les secrets entre eux est risqué."
    phrase: "Deux environnements ne sont pas identiques par magie : leurs écarts se gèrent."
---

## Définition

Un **environnement** est un contexte où tourne l'application, avec sa configuration et ses règles.

## Analogie

Des salles de répétition et la scène.

## En pratique

```yaml
environment:
  name: production
  url: https://shop.example.com
```

## Pièges courants

- Deux environnements ne sont pas identiques par magie : leurs écarts se gèrent.
- Partager les secrets entre eux est risqué.

## À retenir

- Dev, recette, prod.
- Chacun sa configuration.
