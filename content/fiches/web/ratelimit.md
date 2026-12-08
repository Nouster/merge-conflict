---
mot: RATELIMIT
titre: Rate limit
niveau: 3
voir_aussi: [TIMEOUT, GATEWAY]
docs:
  - titre: MDN – 429 Too Many Requests
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status/429
defis:
  - affirmation: "Après un 429, il faut réessayer immédiatement."
    reponse: faux
    explication: "On reste bloqué, parfois plus longtemps : il faut attendre."
    phrase: "Réessayer tout de suite après un 429 : on reste bloqué, parfois plus longtemps."
  - affirmation: "Retry-After dit combien de temps attendre avant de réessayer."
    reponse: vrai
    explication: "En secondes, ou avec une date."
    phrase: "429 + `Retry-After`."
---

## Définition

La **limite de débit** (rate limit) plafonne le nombre d'appels qu'un client peut faire par période : 100 par minute, 10 000 par jour. Au-delà, l'API répond **429 Too Many Requests**, souvent avec `Retry-After` pour dire quand revenir. Elle protège le service des abus et des boucles mal écrites.

## Analogie

Le guichet qui distribue des tickets : une fois le quota du jour atteint, on te dit de revenir demain.

## En pratique

```http
GET /recherche?q=hugo HTTP/1.1
Host: api.exemple.fr

HTTP/1.1 429 Too Many Requests
Retry-After: 60
Content-Type: application/json

{"erreur": "Limite de 100 appels par minute atteinte"}
```

## Pièges courants

- Réessayer tout de suite après un 429 : on reste bloqué, parfois plus longtemps.
- Compter les appels sur chaque serveur séparément : avec 4 serveurs, la limite réelle est 4 fois trop haute.

## À retenir

- Un plafond d'appels par client et par période.
- 429 + `Retry-After`.
- Côté client : attendre, puis réessayer.
