---
mot: PROD
titre: Production
niveau: 2
voir_aussi: [DEPLOYMENT, RELEASE, TAG, HOTFIX]
docs:
  - titre: Atlassian – Environnements de déploiement
    url: https://www.atlassian.com/fr/continuous-delivery/continuous-deployment
defis:
  - affirmation: "On peut tester directement en production sans risque."
    reponse: faux
    explication: "Chaque erreur y touche de vrais utilisateurs : on teste avant."
    phrase: "Modifier directement le serveur : le code ne correspond plus à `main`."
  - affirmation: "Un hotfix se fait à partir de la version en production."
    reponse: vrai
    explication: "C'est `main` qui la représente."
    phrase: "Ce qui y tourne doit être connu."
---

## Définition

La **production** est l'**environnement réel**, utilisé par les clients. Ce qui s'y casse se voit tout de suite : on y arrive **après** des environnements de test et de recette.

## Analogie

La scène pendant le spectacle : les répétitions sont derrière, tout se voit.

## En pratique

```bash
git log -1 origin/main --format=%h       # commit censé être en production
git describe --tags origin/main          # version correspondante
```

## Pièges courants

- Modifier directement le serveur : le code ne correspond plus à `main`.
- Corriger à chaud sans le reporter dans Git : le bug reviendra.

## À retenir

- Environnement réel.
- Ce qui y tourne doit être connu.
