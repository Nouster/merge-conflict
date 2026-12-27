---
mot: MATRIX
titre: "Matrix"
niveau: 2
voir_aussi: [PATHS, SERVLET]
docs:
  - titre: "MDN – Vue d'ensemble du HTTP"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview
defis:
  - affirmation: "Les paramètres matrix se placent après le ? de l'URL."
    reponse: faux
    explication: "Ils sont attachés à un segment du chemin, séparés par un point-virgule ; le ? introduit la query string."
    phrase: "Un paramètre placé après le ? est une query string, pas une matrix."
  - affirmation: "Un paramètre matrix n'est pas renvoyé par getParameter d'une servlet."
    reponse: vrai
    explication: "getParameter ne lit que les paramètres de la query string et du formulaire."
    phrase: "Un paramètre matrix n'est pas lu par un simple request.getParameter en servlet."
---

## Définition

Les **paramètres matrix** sont des couples clé=valeur rattachés à un segment du chemin, séparés par un point-virgule, avant le « ? ».

## Analogie

Des étiquettes collées sur chaque colis, plutôt que sur le bordereau d'envoi.

## En pratique

```http
GET /livres;genre=sf/tomes HTTP/1.1
Host: bibliotheque.exemple.fr
```

## Pièges courants

- Un paramètre matrix n'est pas lu par un simple request.getParameter en servlet.
- Un paramètre placé après le ? est une query string, pas une matrix.

## À retenir

- Matrix = paramètre dans un segment de chemin, avec « ; ».
- Peu de frameworks les gèrent par défaut.
