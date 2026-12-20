---
mot: REPOSITORY
titre: Repository
niveau: 1
voir_aussi: [CRUD, ENTITY, SERVICE, JPA]
docs:
  - titre: Spring Data JPA – Reference
    url: https://docs.spring.io/spring-data/jpa/reference/
defis:
  - affirmation: "On doit écrire la classe qui implémente un repository."
    reponse: faux
    explication: "Spring Data la génère."
    phrase: "Écrire une classe qui l'implémente : Spring la fabrique."
  - affirmation: "Un repository fournit `save` et `findById`."
    reponse: vrai
    explication: "Sans écrire de SQL."
    phrase: "Une interface suffit."
---

## Définition

Un **repository** est une **interface d'accès aux données**. Spring Data en génère l'implémentation : on obtient `save`, `findById`, `delete` sans écrire de SQL.

## Analogie

Un bibliothécaire : tu demandes un livre, tu ne descends pas aux rayons.

## En Java

```java
interface ChatRepo extends JpaRepository<Chat, Long> { }
// chatRepo.save(chat);  chatRepo.findById(1L);
```

## Pièges courants

- Écrire une classe qui l'implémente : Spring la fabrique.
- Y mettre de la logique métier : sa place est dans le service.

## À retenir

- Une interface suffit.
- Il parle à la base, rien d'autre.
