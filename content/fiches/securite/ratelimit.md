---
mot: RATELIMIT
titre: "Limitation de débit"
niveau: 3
voir_aussi: [DDOS, CAPTCHA]
docs:
  - titre: "MDN – 429 Too Many Requests"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429
defis:
  - affirmation: "Limiter par adresse IP suffit contre une attaque répartie."
    reponse: faux
    explication: "Chaque machine reste sous le plafond."
    phrase: "Compter seulement par adresse IP : une attaque répartie passe dessous."
  - affirmation: "Un client bloqué reçoit le code `429`."
    reponse: vrai
    explication: "`Retry-After` lui dit souvent quand revenir."
    phrase: "Au-delà du plafond : `429 Too Many Requests`."
---

## Définition

La **limitation de débit** (*rate limit*) plafonne le **nombre de requêtes** acceptées par client sur une période. Au-delà, le serveur répond `429 Too Many Requests`, souvent avec `Retry-After`. Elle freine la force brute et les abus.

## Analogie

Le tourniquet du métro : une personne à la fois, même si la foule pousse.

## En pratique

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 60
```

## Pièges courants

- Compter seulement par adresse IP : une attaque répartie passe dessous.
- Oublier la page de connexion, la première visée par la force brute.

## À retenir

- Un plafond de requêtes par client et par période.
- Au-delà du plafond : `429 Too Many Requests`.
