---
mot: "PATTERN"
titre: "Motif d'URL"
niveau: 2
voir_aussi: [SUFFIX, PREFIX]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/API/URLPattern
defis:
  - reponse: vrai
    affirmation: "L'API URLPattern du navigateur fait correspondre une URL à un motif avec paramètres nommés."
    explication: "URLPattern compare une URL à un motif et extrait ses paramètres nommés."
    phrase: "L'API URLPattern du navigateur fait correspondre une URL à un motif avec paramètres nommés."
  - reponse: faux
    affirmation: "Un motif d'URL est une expression régulière qui ne peut décrire que des noms de fichiers."
    explication: "Le motif décrit une route : il peut contenir des paramètres nommés."
    phrase: "Ne pas confondre un motif d'URL et une expression régulière : le premier décrit une route, la seconde une suite de caractères."
---

## Définition

Un **motif** (pattern) décrit une famille d'URL à l'aide de variables, comme `/users/:id`, qui correspond à `/users/42`. Il permet au routeur ou au navigateur d'extraire les paramètres sans écrire de logique à la main.

## Analogie

C'est un gabarit de découpe : il décrit la forme générale, et chaque pièce découpée donne une valeur.

## En pratique

```javascript
const motif = new URLPattern({ pathname: "/users/:id" });
console.log(motif.test("https://example.com/users/42")); // true
```

## Pièges courants

- Ne pas confondre un motif d'URL et une expression régulière : le premier décrit une route, la seconde une suite de caractères.
- Un motif d'URL doit correspondre à la chaîne entière, pas à une sous-partie.

## À retenir

- Un motif d'URL peut nommer des paramètres, comme :id.
- L'API URLPattern du navigateur fait correspondre une URL à un motif avec paramètres nommés.
