---
mot: CRUD
titre: CRUD
niveau: 1
voir_aussi: [REPOSITORY, REST, TABLE]
docs:
  - titre: Spring Data JPA – CrudRepository
    url: https://docs.spring.io/spring-data/jpa/reference/repositories/core-concepts.html
defis:
  - affirmation: "CRUD désigne une base de données."
    reponse: faux
    explication: "Il désigne quatre opérations de base."
    phrase: "Croire que `save` ne sait que créer : il met aussi à jour."
  - affirmation: "CRUD veut dire créer, lire, modifier, supprimer."
    reponse: vrai
    explication: "Create, Read, Update, Delete."
    phrase: "**CRUD** est le **sigle des quatre opérations de base** sur des données : *Create, Read, Update, Delete*. Un repository Spring Data les propose toutes faites."
---

## Définition

**CRUD** est le **sigle des quatre opérations de base** sur des données : *Create, Read, Update, Delete*. Un repository Spring Data les propose toutes faites.

## Analogie

Les quatre gestes d'un classeur : ajouter une fiche, la lire, la corriger, la jeter.

## En Java

```java
repo.save(chat);            // créer ou modifier
repo.findById(1L);          // lire
repo.deleteById(1L);        // supprimer
```

## Pièges courants

- Croire que `save` ne sait que créer : il met aussi à jour.
- Oublier qu'une API REST les mappe sur les méthodes HTTP.

## À retenir

- Créer, lire, modifier, supprimer.
- Les repositories Spring Data les fournissent.
