---
mot: NOCONTENT
titre: 204 No Content
niveau: 1
voir_aussi: [STATUT, CORPS, REPONSE]
docs:
  - titre: MDN – 204 No Content
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status/204
defis:
  - affirmation: "Une réponse 204 peut contenir un corps JSON."
    reponse: faux
    explication: "Elle n'a pas de corps."
    phrase: "Une réponse 204 n'a pas de corps."
  - affirmation: "204 convient bien après une suppression réussie."
    reponse: vrai
    explication: "Il n'y a rien à renvoyer."
    phrase: "204 convient bien après une suppression réussie."
---

## Définition

Le code **204 No Content** dit que la requête a **réussi** mais que la réponse **n'a pas de corps**. On l'utilise souvent après une suppression ou une mise à jour sans retour.

## Analogie

Un « c'est fait » de la tête, sans un mot.

## En pratique

```http
DELETE /livres/42 HTTP/1.1
Host: api.exemple.fr

HTTP/1.1 204 No Content
```

## Pièges courants

- Ajouter un corps à une réponse 204 : les clients l'ignorent ou plantent.
- Lire le JSON d'une réponse 204 sans vérifier le code avant.

## À retenir

- Une réponse 204 n'a pas de corps.
- 204 convient bien après une suppression réussie.
