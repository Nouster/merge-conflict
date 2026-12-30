---
mot: PUBLIC
titre: "Directive public de Cache-Control"
niveau: 2
voir_aussi: [PRIVATE, VARY]
docs:
  - titre: "MDN – En-tête Cache-Control"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control
defis:
  - affirmation: "« public » autorise les caches partagés à stocker la réponse."
    reponse: vrai
    explication: "Le mot règle la mémorisation par les caches partagés."
    phrase: "« public » autorise les caches partagés à stocker la réponse."
  - affirmation: "« public » donne le droit de lire la page à n'importe qui."
    reponse: faux
    explication: "« public » ne contrôle pas l'accès, seulement la mise en cache."
    phrase: "`public` n'ouvre aucun accès : il permet seulement aux caches partagés de garder la réponse."
---

## Définition

La directive **`public`** autorise les caches partagés, comme un CDN ou un proxy, à garder la réponse. Elle ne donne aucun droit d'accès : elle règle seulement la mémorisation.

## Analogie

Un plat préparé à l'avance, gardé au frigo : plusieurs clients peuvent le servir, selon les règles de la cuisine.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/css
Cache-Control: public, max-age=3600
```

## Pièges courants

- `public` n'ouvre aucun accès : il permet seulement aux caches partagés de garder la réponse.
- Ne jamais marquer `public` une page personnelle : un CDN pourrait la servir à un autre visiteur.

## À retenir

- « public » autorise les caches partagés à stocker la réponse.
- « private » réserve la copie au navigateur de l'utilisateur.
