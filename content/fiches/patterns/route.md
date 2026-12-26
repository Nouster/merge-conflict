---
mot: "ROUTE"
titre: "Route"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "`GET /users` et `POST /users` peuvent être deux routes."
    reponse: vrai
    explication: "La méthode les distingue."
    phrase: "Une route relie une demande à un traitement."
  - affirmation: "Une route ne dépend que du nom du serveur."
    reponse: faux
    explication: "Elle dépend du chemin et de la méthode."
    phrase: "Déclarer deux routes identiques."
---

## Définition

Une **route** associe une **adresse (et une méthode)** au code qui la traite.

## Analogie

Le plan d'un standard : tel numéro, tel service.

## En Java

```java
class Router {
    java.util.Map<String, Runnable> routes = new java.util.HashMap<>();
    void add() { routes.put("GET /users", () -> { }); }   // une route
}
```

## Pièges courants

- Déclarer deux routes identiques.
- Mettre la logique métier dans la table des routes.

## À retenir

- Une route relie une demande à un traitement.
- La méthode HTTP compte.
