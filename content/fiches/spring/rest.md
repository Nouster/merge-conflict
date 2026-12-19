---
mot: REST
titre: REST
niveau: 1
voir_aussi: [ENDPOINT, JSON, STATUT, CRUD]
docs:
  - titre: Spring – Building a RESTful Web Service
    url: https://spring.io/guides/gs/rest-service/
defis:
  - affirmation: "REST est un logiciel serveur."
    reponse: faux
    explication: "C'est un style d'architecture d'API."
    phrase: "Mettre un verbe dans l'URL (`/creerChat`) : la méthode HTTP le dit déjà."
  - affirmation: "En REST, la méthode HTTP dit l'action et l'URL la ressource."
    reponse: vrai
    explication: "`DELETE /chats/3` supprime le chat 3."
    phrase: "Ressource = URL, action = méthode HTTP."
---

## Définition

**REST** est un **style d'API web** : chaque ressource a une URL, et la méthode HTTP (`GET`, `POST`, `PUT`, `DELETE`) dit l'action à faire dessus.

## Analogie

Une bibliothèque : chaque livre a sa cote (l'URL) et on le consulte, l'emprunte ou le rend (les méthodes).

## En pratique

```text
GET    /chats      -> liste
POST   /chats      -> crée
GET    /chats/3    -> lit le chat 3
DELETE /chats/3    -> le supprime
```

## Pièges courants

- Mettre un verbe dans l'URL (`/creerChat`) : la méthode HTTP le dit déjà.
- Croire que REST impose JSON : c'est l'usage courant, pas une obligation.

## À retenir

- Ressource = URL, action = méthode HTTP.
- Pas de verbe dans l'URL.
