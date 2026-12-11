---
mot: PROGRESSIF
titre: Déploiement progressif
niveau: 2
voir_aussi: [CANARY, ROLLOUT, FEATUREFLAG]
docs:
  - titre: Google Cloud – Application deployment and testing strategies
    url: https://cloud.google.com/architecture/application-deployment-and-testing-strategies
defis:
  - affirmation: "Un déploiement progressif va forcément plus lentement en cas de problème."
    reponse: faux
    explication: "Il limite les dégâts : peu d'utilisateurs touchés."
    phrase: "Peu d'utilisateurs sont touchés si la version est mauvaise."
  - affirmation: "On l'arrête automatiquement si le taux d'erreur dépasse un seuil."
    reponse: vrai
    explication: "Sans attendre un humain."
    phrase: "On l'arrête automatiquement si le taux d'erreur dépasse un seuil."
---

## Définition

Un **déploiement progressif** expose la nouvelle version **par paliers** : 1 %, 10 %, 50 %, 100 % des utilisateurs, en surveillant les erreurs à chaque étape.

## Analogie

Entrer dans une eau froide petit à petit, prêt à ressortir.

## En pratique

```yaml
# paliers d'un déploiement progressif (exemple de configuration)
etapes:
  - poids: 1
    pause: 10m
  - poids: 10
    pause: 30m
  - poids: 100
```

## Pièges courants

- Passer les paliers sans regarder les métriques.
- Des paliers trop courts pour voir un problème apparaître.

## À retenir

- On l'arrête automatiquement si le taux d'erreur dépasse un seuil.
- Peu d'utilisateurs sont touchés si la version est mauvaise.
