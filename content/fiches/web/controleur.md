---
mot: CONTROLEUR
titre: Contrôleur REST
niveau: 2
voir_aussi: [ENDPOINT, CRUD, SERIALISER]
docs:
  - titre: Spring – Building a RESTful Web Service
    url: https://spring.io/guides/gs/rest-service
defis:
  - affirmation: "Un contrôleur doit contenir toute la logique métier."
    reponse: faux
    explication: "Il reçoit, délègue et répond."
    phrase: "Mettre les calculs et l'accès à la base directement dans le contrôleur."
  - affirmation: "Avec `@RestController`, l'objet renvoyé devient le corps de la réponse."
    reponse: vrai
    explication: "Spring le convertit en JSON."
    phrase: "Avec `@RestController`, l'objet renvoyé devient le corps JSON de la réponse."
---

## Définition

Un **contrôleur** est la classe qui reçoit les requêtes HTTP. Avec `@RestController`, chaque méthode est liée à une adresse et une méthode HTTP, et l'objet qu'elle renvoie devient le **corps JSON** de la réponse. Il **délègue** le travail métier à un service.

## Analogie

Le guichetier d'une mairie : il reçoit les demandes et les transmet au bon service, sans traiter chaque dossier lui-même.

## En pratique

```http
GET /livres/42 HTTP/1.1
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json

{"id": 42, "titre": "Dune"}
```

## Pièges courants

- Mettre les calculs et l'accès à la base directement dans le contrôleur.
- Renvoyer une entité de base de données entière, avec des champs à ne pas exposer.

## À retenir

- Avec `@RestController`, l'objet renvoyé devient le corps JSON de la réponse.
- Le contrôleur reçoit et répond ; il délègue le métier à un service.
