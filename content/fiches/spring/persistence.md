---
mot: PERSISTENCE
titre: "Persistance"
niveau: 2
voir_aussi: ["SORT", "COMMIT"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Une entité persistée est enregistrée dans la base de données."
    reponse: vrai
    explication: "La persistance rend l'état des objets durable."
    phrase: "persist rend une entité durable."
  - affirmation: "Une entité créée avec new est déjà enregistrée en base."
    reponse: faux
    explication: "Elle reste en mémoire tant qu'on ne la persiste pas."
    phrase: "Une entité créée en mémoire n'est pas persistée sans persist ou save."
---

## Définition

Capacité à **conserver l'état des objets** au-delà de l'exécution du programme, en les enregistrant dans une base de données.

## Analogie

Comme un carnet de notes qui garde l'histoire, même après que la journée est finie.

## En Java

```java
EntityManager em = emf.createEntityManager();
em.persist(produit); // rend l'entité durable dans la base
```

## Pièges courants

- Une entité créée en mémoire n'est pas persistée sans persist ou save.
- Le contexte de persistance est lié à la transaction, pas à l'application.

## À retenir

- persist rend une entité durable.
- Une entité gérée est suivie par le contexte.
