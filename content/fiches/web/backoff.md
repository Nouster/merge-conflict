---
mot: BACKOFF
titre: Backoff exponentiel
niveau: 3
voir_aussi: [TIMEOUT, RATELIMIT, WEBSOCKET]
docs:
  - titre: Google Cloud – Backoff exponentiel
    url: https://cloud.google.com/memorystore/docs/redis/exponential-backoff?hl=fr
defis:
  - affirmation: "Après une coupure, mieux vaut se reconnecter aussitôt, en boucle."
    reponse: faux
    explication: "On attend de plus en plus longtemps."
    phrase: "On double l'attente à chaque échec, jusqu'à un plafond."
  - affirmation: "On ajoute un peu de hasard à chaque attente."
    reponse: vrai
    explication: "Pour que tous les clients ne reviennent pas ensemble."
    phrase: "Un peu de hasard évite que tous les clients reviennent ensemble."
---

## Définition

Le **backoff exponentiel** espace les nouvelles tentatives en **doublant** l'attente à chaque échec : 1 s, 2 s, 4 s, 8 s… jusqu'à un plafond. On y ajoute un peu de **hasard** (jitter) pour que des milliers de clients ne reviennent pas tous à la même seconde.

## Analogie

Rappeler un ami occupé : dans une minute, puis cinq, puis un quart d'heure.

## En pratique

```javascript
let attente = 1000;
function reconnecter() {
  setTimeout(() => {
    attente = Math.min(attente * 2, 30000) + Math.random() * 500;
    // nouvelle tentative de connexion ici
  }, attente);
}
```

## Pièges courants

- Se reconnecter en boucle sans pause et achever un serveur déjà en difficulté.
- Oublier le plafond : l'attente devient des heures.

## À retenir

- On double l'attente à chaque échec, jusqu'à un plafond.
- Un peu de hasard évite que tous les clients reviennent ensemble.
