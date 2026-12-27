---
mot: ROUTE
titre: "Route"
niveau: 1
voir_aussi: ["API", "USER"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "@GetMapping définit une route GET."
    reponse: vrai
    explication: "Elle associe une URL en GET à une méthode."
    phrase: "URL + méthode mène au traitement"
  - affirmation: "Une route est forcément une requête SQL."
    reponse: faux
    explication: "Elle concerne les URL et les appels HTTP."
    phrase: "Une route est une table SQL."
---

## Définition

Une **route** associe une URL et une méthode HTTP à un traitement, comme `GET /clients/{id}`.

## Analogie

Comme l'itinéraire d'un facteur qui indique quelle rue mène à quelle porte.

## En Java

```java
@RestController
@RequestMapping("/clients")
public class ClientController {
    @GetMapping("/{id}") // route GET /clients/{id}
    public String lire() { return "ok"; }
}
```

## Pièges courants

- Une route est une table SQL.
- Une route ne peut pas contenir de variable.

## À retenir

- URL + méthode mène au traitement
- Déclarée par @GetMapping et ses cousins
