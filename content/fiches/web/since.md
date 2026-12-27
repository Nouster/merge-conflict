---
mot: "SINCE"
titre: "Borne de début"
niveau: 2
voir_aussi: [UNTIL, AGE]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/If-Modified-Since
defis:
  - reponse: vrai
    affirmation: "Le paramètre since fixe le début d'une période."
    explication: "since fixe le début ; avec If-Modified-Since, la date sert de point de comparaison."
    phrase: "Le paramètre since fixe le début d'une période."
  - reponse: faux
    affirmation: "Le mot since fixe la fin d'une période."
    explication: "since fixe le début de la période, pas sa fin."
    phrase: "Ne pas confondre since et until : since fixe le début, until la fin."
---

## Définition

Le mot **since** introduit le début d'une période, comme dans l'en-tête `If-Modified-Since`, qui demande la ressource seulement si elle a changé après une date donnée.

## Analogie

C'est la date de début inscrite en haut d'un relevé : tout ce qui suit est compté.

## En pratique

```http
GET /rapport.pdf HTTP/1.1
Host: files.example.com
If-Modified-Since: Mon, 01 Jan 2024 00:00:00 GMT
```

## Pièges courants

- Ne pas confondre since et until : since fixe le début, until la fin.
- La date de If-Modified-Since suit le format HTTP, pas le format ISO.

## À retenir

- Si la ressource n'a pas changé, le serveur répond 304 Not Modified à If-Modified-Since.
- Le paramètre since fixe le début d'une période.
