---
mot: EXTENDS
titre: "extends"
niveau: 3
voir_aussi: ["CDS", "HEAP"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Une classe Java ne peut étendre qu'une seule classe."
    reponse: vrai
    explication: "L'héritage multiple de classes n'existe pas en Java."
    phrase: "Une classe a un seul parent"
  - affirmation: "Une classe peut étendre plusieurs classes parentes en Java."
    reponse: faux
    explication: "Java n'autorise qu'un seul parent de classe."
    phrase: "extends sert à implémenter une interface"
---

## Définition

Mot-clé Java qui fait **hériter** une classe d'une classe parente, ou une interface d'autres interfaces.

## Analogie

Comme un enfant qui reprend les traits de ses parents et ajoute les siens.

## En Java

```java
interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}
```

## Pièges courants

- extends sert à implémenter une interface
- Une classe peut hériter de plusieurs classes

## À retenir

- Une classe a un seul parent
- Une interface peut étendre plusieurs interfaces
