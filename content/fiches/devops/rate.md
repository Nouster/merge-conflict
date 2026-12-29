---
mot: RATE
titre: RATE
niveau: 1
voir_aussi: []
docs:
- titre: prometheus.io
  url: https://prometheus.io/docs/prometheus/latest/querying/functions/#rate
defis:
- affirmation: Compteur vers valeur par seconde.
  reponse: vrai
  explication: rate() calcule la vitesse par seconde d'un compteur sur une fenêtre de temps..
  phrase: Compteur vers valeur par seconde.
- affirmation: 'Bonne idée : l''utiliser sur une jauge.'
  reponse: faux
  explication: Elle est prévue pour les compteurs.
  phrase: 'L''utiliser sur une jauge : elle est prévue pour les compteurs.'
---

## Définition

`rate()` calcule la **vitesse par seconde** d'un compteur sur une fenêtre de temps.

## Analogie

Le compteur kilométrique transformé en vitesse moyenne.

## En pratique

```text
sum(rate(http_requests_total[5m])) # requêtes par seconde
```

## Pièges courants

- L'utiliser sur une jauge : elle est prévue pour les compteurs.
- Choisir une fenêtre plus courte que deux collectes : le résultat est vide.

## À retenir

- Compteur vers valeur par seconde.
- Elle gère les remises à zéro.
