---
mot: MANAGER
titre: "EntityManager"
niveau: 1
voir_aussi: ["SAVE", "CREATE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "L'EntityManager suit l'état des entités gérées."
    reponse: vrai
    explication: "Il garde trace de leurs changements dans le contexte."
    phrase: "Pilote les entités JPA"
  - affirmation: "L'EntityManager n'a aucun lien avec JPA."
    reponse: faux
    explication: "C'est l'interface centrale de JPA."
    phrase: "Le créer avec `new` : il s'injecte."
---

## Définition

Un **EntityManager** suit les entités d'un contexte de persistance et exécute les opérations vers la base.

## Analogie

Comme un bibliothécaire qui sort, range et rend les livres d'un fonds.

## En Java

```java
public class ClientDao {
    @PersistenceContext
    private EntityManager em; // injecté par Spring
}
```

## Pièges courants

- Le créer avec `new` : il s'injecte.
- Le réserver aux lectures : il enregistre et supprime aussi.

## À retenir

- Pilote les entités JPA
- Injecté avec @PersistenceContext
