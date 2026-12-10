---
mot: NOCACHE
titre: Cache-Control no-cache
niveau: 3
voir_aussi: [CACHE, ETAG, MAXAGE]
docs:
  - titre: MDN – Cache-Control
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Cache-Control
defis:
  - affirmation: "`no-cache` interdit de garder la réponse."
    reponse: faux
    explication: "C'est `no-store`."
    phrase: "`no-cache` garde la réponse mais revérifie ; `no-store` ne garde rien."
  - affirmation: "Avec `no-cache` et un ETag, la revérification coûte peu."
    reponse: vrai
    explication: "Un 304 sans corps suffit."
    phrase: "Avec un ETag, la revérification ne renvoie qu'un 304 sans corps."
---

## Définition

**no-cache** permet de **garder** la réponse, mais oblige à **revérifier** auprès du serveur avant chaque usage. Avec un ETag, le serveur répond `304 Not Modified` sans renvoyer le corps. Pour interdire tout stockage, c'est **no-store**.

## Analogie

Garder le journal, mais appeler le kiosque pour savoir s'il y a une nouvelle édition.

## En pratique

```http
HTTP/1.1 200 OK
Cache-Control: no-cache
ETag: "v12"
```

## Pièges courants

- Utiliser `no-cache` pour des données sensibles qu'il ne fallait pas stocker.
- Mettre `no-store` partout « par sécurité » et perdre tout le bénéfice du cache.

## À retenir

- `no-cache` garde la réponse mais revérifie ; `no-store` ne garde rien.
- Avec un ETag, la revérification ne renvoie qu'un 304 sans corps.
