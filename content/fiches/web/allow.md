---
mot: ALLOW
titre: En-tête Allow
niveau: 2
voir_aussi: [STATUT, GET, POST]
docs:
  - titre: MDN – Allow
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Allow
defis:
  - affirmation: "Un 405 n'a pas besoin de dire quelles méthodes sont permises."
    reponse: faux
    explication: "Il doit porter l'en-tête `Allow`."
    phrase: "Un 405 doit porter l'en-tête `Allow`."
  - affirmation: "Une requête `OPTIONS` peut renvoyer `Allow`."
    reponse: vrai
    explication: "Pour découvrir les méthodes possibles."
    phrase: "Une requête `OPTIONS` peut aussi renvoyer `Allow`."
---

## Définition

**Allow** liste les **méthodes** acceptées sur une adresse : `Allow: GET, POST`. Le serveur doit l'envoyer avec un **405 Method Not Allowed**, pour dire au client ce qu'il peut faire à la place.

## Analogie

L'affichette sur une porte : « Entrée seulement, sortie par l'autre côté ».

## En pratique

```http
DELETE /livres HTTP/1.1
Host: api.exemple.fr

HTTP/1.1 405 Method Not Allowed
Allow: GET, POST
```

## Pièges courants

- Répondre 405 sans `Allow`.
- Répondre 404 alors que l'adresse existe mais pas la méthode.

## À retenir

- Un 405 doit porter l'en-tête `Allow`.
- Une requête `OPTIONS` peut aussi renvoyer `Allow`.
