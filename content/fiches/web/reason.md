---
mot: REASON
titre: Libellé de statut (reason phrase)
niveau: 1
voir_aussi: [LOGIN, CODE]
docs:
  - titre: MDN – Codes de statut de réponse HTTP
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status
defis:
  - affirmation: "En HTTP/2 et HTTP/3, le libellé n'est plus transmis."
    reponse: vrai
    explication: "Seul le code numérique est envoyé ; le texte n'a plus de place dans ces versions."
    phrase: "En HTTP/2 et HTTP/3, il n'est plus transmis."
  - affirmation: "Un client doit décider d'après le libellé plutôt que le code."
    reponse: faux
    explication: "Le code fait foi ; le libellé est purement informatif."
    phrase: "Se fier au libellé pour décider : c'est le code qui fait foi."
---

## Définition

La **reason phrase** est le court texte qui suit le code dans la ligne de statut HTTP, comme `OK` ou `Bad Request`. Elle est purement informative : le client se fie au **code**, pas au texte.

## Analogie

Le libellé d'un tiroir : utile à lire, mais c'est le numéro qui range.

## En pratique

```http
HTTP/1.1 400 Bad Request
```

## Pièges courants

- Se fier au libellé pour décider : c'est le code qui fait foi.
- Chercher le libellé en HTTP/2 : il n'est pas transmis.

## À retenir

- Le libellé est facultatif et informatif.
- En HTTP/2 et HTTP/3, il n'est plus transmis.
