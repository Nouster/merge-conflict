---
mot: POJO
titre: "POJO"
niveau: 2
voir_aussi: ["CAPTOR", "OPENAPI"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Un POJO peut être testé sans démarrer Spring."
    reponse: vrai
    explication: "Il n'a pas besoin du conteneur pour être instancié."
    phrase: "Un POJO se teste avec JUnit seul"
  - affirmation: "Un POJO doit hériter d'une classe de Spring."
    reponse: faux
    explication: "Un POJO n'impose aucun héritage de framework."
    phrase: "Lui faire hériter d'une classe du framework : ce n'est plus un POJO."
---

## Définition

Classe Java **simple**, sans héritage ni annotation imposés par un framework. Elle porte des données et de la logique, testable sans démarrer Spring.

## Analogie

Une fiche de papier vierge : elle contient ce qu'on écrit dessus, sans règle imposée.

## En Java

```java
public class Client {
    private String nom; // donnée simple, sans framework
    public String getNom() { return nom; }
}
```

## Pièges courants

- Lui faire hériter d'une classe du framework : ce n'est plus un POJO.
- Croire qu'un bean ne peut pas en être un : Spring gère très bien de simples classes.

## À retenir

- Un POJO se teste avec JUnit seul
- Il n'hérite d'aucune classe du framework
