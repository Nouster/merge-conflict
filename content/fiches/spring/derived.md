---
mot: DERIVED
titre: "Derived query"
niveau: 3
voir_aussi: ["PAGEABLE", "AUDIT"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "findByEmail fonctionne sans @Query si Email est une propriété."
    reponse: vrai
    explication: "Spring analyse le nom et déduit la requête."
    phrase: "findBy... génère la clause WHERE"
  - affirmation: "Il faut écrire le SQL pour toute méthode de repository."
    reponse: faux
    explication: "Pour les cas simples, le nom suffit."
    phrase: "Le nom de méthode est libre"
---

## Définition

Requête que Spring Data **génère à partir du nom de la méthode** de ton repository.

## Analogie

Comme demander « les clients dont le nom commence par A » sans écrire la recherche.

## En Java

```java
interface UserRepository extends JpaRepository<User, Long> {
    List<User> findByEmailAndActiveTrue(String email); // SQL déduit du nom
}
```

## Pièges courants

- Le nom de méthode est libre
- Il faut toujours ajouter @Query

## À retenir

- findBy... génère la clause WHERE
- Le nom doit suivre les propriétés
