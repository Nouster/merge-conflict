---
mot: PRIVATE
titre: "Directive private de Cache-Control"
niveau: 2
voir_aussi: [PUBLIC, NOSTORE]
docs:
  - titre: "MDN – En-tête Cache-Control"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control
defis:
  - affirmation: "Les caches partagés n'ont pas le droit de garder une réponse `private`."
    reponse: vrai
    explication: "Un cache partagé doit ignorer une réponse marquée private."
    phrase: "Les caches partagés n'ont pas le droit de garder une réponse `private`."
  - affirmation: "`private` empêche le navigateur de conserver la page."
    reponse: faux
    explication: "Le navigateur peut la garder ; seul no-store l'interdit."
    phrase: "`private` n'empêche pas le navigateur de garder la page : seul `no-store` l'interdit."
---

## Définition

La directive **`private`** réserve la copie de la réponse au navigateur de l'utilisateur : les caches partagés, comme un CDN, ne doivent pas la garder. Elle convient aux pages personnalisées.

## Analogie

Un courrier nominatif : seul le destinataire l'ouvre, le facteur ne le garde pas dans son bureau commun.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Cache-Control: private, max-age=0
```

## Pièges courants

- `private` n'empêche pas le navigateur de garder la page : seul `no-store` l'interdit.
- Une page personnelle doit être `private` ou `no-store`, jamais `public`.

## À retenir

- `private` réserve la copie au navigateur de l'utilisateur.
- Les caches partagés n'ont pas le droit de garder une réponse `private`.
