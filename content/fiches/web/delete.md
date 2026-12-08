---
mot: DELETE
titre: DELETE
niveau: 2
voir_aussi: [IDEMPOTENT, CRUD, PUT]
docs:
  - titre: MDN – DELETE
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Methods/DELETE
defis:
  - affirmation: "Un DELETE idempotent renvoie toujours le même code de réponse."
    reponse: faux
    explication: "Le second peut renvoyer 404 : c'est l'état du serveur qui reste le même."
    phrase: "Croire qu'idempotent veut dire « même réponse » : c'est l'état du serveur qui reste le même."
  - affirmation: "204 No Content est une réponse courante à un DELETE réussi."
    reponse: vrai
    explication: "Il n'y a rien à renvoyer dans le corps."
    phrase: "204 No Content est la réponse courante."
---

## Définition

**DELETE** **supprime** la ressource désignée par l'URL. Il est **idempotent** : après la première suppression, les suivantes ne changent plus rien, même si le code de réponse peut passer de 204 à 404.

## Analogie

Rayer un nom d'une liste : le rayer une seconde fois ne change rien à la liste.

## En pratique

```http
DELETE /commandes/42 HTTP/1.1
Host: api.exemple.fr

HTTP/1.1 204 No Content
```

## Pièges courants

- Croire qu'idempotent veut dire « même réponse » : c'est l'état du serveur qui reste le même.
- Mettre un corps dans un DELETE : beaucoup de serveurs l'ignorent.
- Le confondre avec le DELETE de SQL : ici, on supprime une ressource par son URL, pas des lignes par une clause WHERE.

## À retenir

- Supprime la ressource de l'URL.
- Idempotent : l'état ne change plus après la première fois.
- 204 No Content est la réponse courante.
