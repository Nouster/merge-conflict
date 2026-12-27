---
mot: THROUGHPUT
titre: "Débit"
niveau: 3
voir_aussi: [BURST, SLO]
docs:
  - titre: "MDN – Glossaire : Bandwidth"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Bandwidth
defis:
  - affirmation: "Un débit élevé garantit une latence faible."
    reponse: faux
    explication: "Les deux se mesurent séparément ; un débit élevé ne dit rien du délai d'une requête."
    phrase: "Confondre débit et latence : un débit élevé n'annonce rien sur le délai d'une requête."
  - affirmation: "La latence mesure le délai d'une seule requête."
    reponse: vrai
    explication: "Elle se mesure en millisecondes, par requête."
    phrase: "La latence mesure le délai d'une seule requête."
---

## Définition

Le **débit** (throughput) est la quantité de données ou de requêtes traitées par unité de temps. Il se distingue de la latence, le délai d'une seule requête.

## Analogie

Une autoroute : le débit compte les voitures qui passent par heure, la latence le temps d'un seul trajet.

## En pratique

```javascript
const octets = 50 * 1024 * 1024;
const secondes = 10;
console.log(octets / secondes / 1024 / 1024 + " Mo/s"); // 5 Mo/s
```

## Pièges courants

- Confondre débit et latence : un débit élevé n'annonce rien sur le délai d'une requête.
- Croire que la bande passante fixe le débit réel : un serveur lent le limite aussi.

## À retenir

- Le débit compte le travail fait par seconde.
- La latence mesure le délai d'une seule requête.
