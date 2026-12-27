---
mot: DELETE
titre: "Méthode DELETE"
niveau: 1
voir_aussi: [HTTP, REQUEST, STATUS, SERVER]
docs:
  - titre: "MDN – Méthode DELETE"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods/DELETE
defis:
  - affirmation: "Après une suppression, il vaut la peine de relire la ressource."
    reponse: vrai
    explication: "On confirme qu'elle n'existe plus."
    phrase: "Contrôler qu'elle a disparu."
  - affirmation: "Les tests de suppression peuvent viser les vraies données."
    reponse: faux
    explication: "On utilise des données de test."
    phrase: "Tester la suppression sur de vraies données."
---

## Définition

`DELETE` est la méthode HTTP qui **demande la suppression d'une ressource**. Un test d'API l'envoie puis vérifie que la ressource a bien disparu.

## Analogie

Demander à la mairie de retirer un nom d'un registre, puis vérifier qu'il n'y est plus.

## En pratique

```http
DELETE /users/7 HTTP/1.1
Host: exemple.fr

HTTP/1.1 204 No Content
```

## Pièges courants

- Ne vérifier que le statut, sans relire la ressource ensuite.
- Tester la suppression sur de vraies données.

## À retenir

- `DELETE` supprime une ressource.
- Contrôler qu'elle a disparu.
