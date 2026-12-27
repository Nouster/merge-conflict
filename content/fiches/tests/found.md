---
mot: FOUND
titre: "Found (trouvé)"
niveau: 1
voir_aussi: [MISSING, SEARCH, ERROR]
docs:
  - titre: "MDN – 404 Not Found"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/404
defis:
  - affirmation: "Le code HTTP `302 Found` est une redirection."
    reponse: vrai
    explication: "Malgré son nom, ce n'est pas un 200."
    phrase: "Confondre le code HTTP `302 Found`, une redirection, avec un succès."
  - affirmation: "Si aucun test n'est trouvé, tout est vérifié."
    reponse: faux
    explication: "Rien n'a été exécuté."
    phrase: "Croire qu'aucun test trouvé vaut une réussite."
---

## Définition

**Found** veut dire **trouvé** : on le lit dans des messages comme `Not Found` ou `No tests found`. Sa présence ou sa négation dit si la recherche a abouti.

## Analogie

Le bureau des objets trouvés : on vous dit si votre parapluie y est.

## En pratique

```text
$ npx jest panier
No tests found, exiting with code 1

GET /api/users/999
HTTP/1.1 404 Not Found
```

## Pièges courants

- Croire qu'aucun test trouvé vaut une réussite.
- Confondre le code HTTP `302 Found`, une redirection, avec un succès.

## À retenir

- `Not Found` = introuvable.
- Zéro test trouvé n'est pas un succès.
