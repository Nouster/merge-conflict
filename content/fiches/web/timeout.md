---
mot: TIMEOUT
titre: Timeout
niveau: 3
voir_aussi: [LATENCE, RATELIMIT, GATEWAY, IDEMPOTENT]
docs:
  - titre: MDN – 504 Gateway Timeout
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status/504
  - titre: MDN – AbortSignal.timeout()
    url: https://developer.mozilla.org/fr/docs/Web/API/AbortSignal/timeout_static
defis:
  - affirmation: "Tous les clients HTTP ont un délai d'attente raisonnable par défaut."
    reponse: faux
    explication: "Certains attendent indéfiniment : il faut le fixer soi-même."
    phrase: "Garder le délai par défaut sans le connaître : certains clients HTTP attendent indéfiniment."
  - affirmation: "Après un timeout, on ne rejoue sans crainte qu'un appel idempotent."
    reponse: vrai
    explication: "Un POST rejoué peut être traité deux fois."
    phrase: "Après un timeout, réessayer avec un délai croissant, et seulement si l'appel est idempotent."
---

## Définition

Un **timeout** (délai d'attente) fixe le temps maximal qu'on accepte d'attendre une connexion ou une réponse ; au-delà, on **abandonne** et on traite l'erreur. Sans timeout, un service lent bloque ceux qui l'appellent, et la panne se propage.

## Analogie

Le minuteur du four : à la sonnerie, tu sors le plat au lieu d'attendre indéfiniment.

## En pratique

```http
GET /stocks/42 HTTP/1.1
Host: api.exemple.fr

HTTP/1.1 504 Gateway Timeout
Content-Type: application/json

{"erreur": "Le service stocks n'a pas répondu en 30 s"}
```

## Pièges courants

- Garder le délai par défaut sans le connaître : certains clients HTTP attendent indéfiniment.
- Réessayer immédiatement et en boucle après un timeout : on achève un service déjà surchargé.
- Confondre 504 (l'intermédiaire a attendu le serveur en vain) et 408 (le serveur a attendu le client).

## À retenir

- Toujours fixer un délai maximal.
- Après un timeout, réessayer avec un délai croissant, et seulement si l'appel est idempotent.
- 504 : le serveur derrière n'a pas répondu à temps.
