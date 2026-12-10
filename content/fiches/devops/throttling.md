---
mot: THROTTLING
titre: Throttling (limitation de débit)
niveau: 3
voir_aussi: [QUOTA, RESILIENCE, TRAFIC]
docs:
  - titre: MDN – 429 Too Many Requests
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Status/429
defis:
  - affirmation: "Le throttling est une panne du serveur."
    reponse: faux
    explication: "C'est une limite voulue, pour se protéger."
    phrase: "Le throttling est une limite voulue, pour se protéger."
  - affirmation: "Le code HTTP 429 signale qu'on a dépassé la limite."
    reponse: vrai
    explication: "Avec souvent un en-tête Retry-After."
    phrase: "Le code HTTP 429 signale qu'on a dépassé la limite."
---

## Définition

Le **throttling** **limite volontairement** le débit des requêtes d'un client : au-delà d'un seuil, on ralentit ou on répond **429 Too Many Requests**. Le service se protège d'un client trop gourmand.

## Analogie

Le feu de régulation à l'entrée d'une autoroute : une voiture à la fois.

## En pratique

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 30
Content-Type: application/json

{"erreur": "trop de requêtes, réessayez dans 30 secondes"}
```

## Pièges courants

- Côté client, réessayer tout de suite en boucle après un 429.
- Appliquer la même limite à tous, même aux appels internes vitaux.

## À retenir

- Le throttling est une limite voulue, pour se protéger.
- Le code HTTP 429 signale qu'on a dépassé la limite.
