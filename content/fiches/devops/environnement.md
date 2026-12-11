---
mot: ENVIRONNEMENT
titre: Environnement
niveau: 2
voir_aussi: [DEPLOIEMENT, VARIABLE, SERVEUR, SECRET]
docs:
  - titre: The Twelve-Factor App – Configuration
    url: https://12factor.net/fr/config
defis:
  - affirmation: "On utilise de vraies données clients en développement pour être réaliste."
    reponse: faux
    explication: "C'est à éviter."
    phrase: "Utiliser des données réelles de clients en développement."
  - affirmation: "D'un environnement à l'autre, l'artefact est le même, seule la configuration change."
    reponse: vrai
    explication: "On déploie ce qu'on a testé."
    phrase: "Même artefact, configuration différente."
---

## Définition

Un **environnement** est une installation complète de l'application : **développement**, **recette** (ou *staging*), **production**. Le même artefact passe de l'un à l'autre ; seule la **configuration** change (adresses, identifiants), fournie par des variables d'environnement. Ce jeu a ainsi deux environnements : production et develop.

## Analogie

Les répétitions d'une pièce de théâtre : en salle de répétition, puis la générale en costume sur la vraie scène, et enfin la première devant le public.

## En pratique

```yaml
jobs:
  deploy-staging:
    runs-on: ubuntu-latest
    environment: staging
    steps:
      - run: ./deployer.sh
        env:
          API_URL: https://staging.example.org
  deploy-production:
    needs: deploy-staging
    runs-on: ubuntu-latest
    environment: production        # peut exiger une approbation
    steps:
      - run: ./deployer.sh
        env:
          API_URL: https://example.org
```

## Pièges courants

- Reconstruire l'application pour chaque environnement : on ne teste pas ce qu'on déploie.
- Une recette trop différente de la production.
- Utiliser des données réelles de clients en développement.

## À retenir

- Dev, recette, production.
- Même artefact, configuration différente.
- La recette ressemble le plus possible à la production.
