---
mot: RESSOURCE
titre: Ressource
niveau: 2
voir_aussi: [REST, ENDPOINT, CRUD, SERIALISER]
docs:
  - titre: MDN – Identifier des ressources sur le Web
    url: https://developer.mozilla.org/fr/docs/Web/URI
defis:
  - affirmation: "Une bonne URL de ressource contient un verbe, comme /creerClient."
    reponse: faux
    explication: "On nomme les ressources avec des noms ; la méthode porte le verbe."
    phrase: "Nommer avec des verbes (`/creerClient`) au lieu de noms (`/clients`)."
  - affirmation: "Une ressource n'a pas à copier une table de la base de données."
    reponse: vrai
    explication: "Elle expose ce dont le client a besoin, pas le schéma interne."
    phrase: "Exposer sa table de base de données telle quelle : la ressource est ce dont le client a besoin, pas le schéma interne."
---

## Définition

Une **ressource** est ce que désigne une URL dans une API REST : un livre, un client, une commande, ou une **collection** de ceux-ci. Le client ne manipule jamais la ressource elle-même, mais une **représentation**, souvent en JSON.

## Analogie

Une maison et son annonce : les photos en sont une représentation, la maison reste à sa place.

## En pratique

```http
GET /clients/7/commandes HTTP/1.1
Host: api.exemple.fr
Accept: application/json
```

## Pièges courants

- Nommer avec des verbes (`/creerClient`) au lieu de noms (`/clients`).
- Mélanger singulier et pluriel : `/client/7` ici, `/commandes` là.
- Exposer sa table de base de données telle quelle : la ressource est ce dont le client a besoin, pas le schéma interne.

## À retenir

- Un nom au pluriel pour une collection : `/livres`.
- Un identifiant pour un élément : `/livres/42`.
- Le JSON n'est qu'une représentation.
