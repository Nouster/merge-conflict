---
mot: DIALECT
titre: "Dialecte (dialect)"
niveau: 1
voir_aussi: ["MYSQL", "JOIN"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Chaque moteur SQL a son dialecte dans Hibernate."
    reponse: vrai
    explication: "Hibernate adapte la syntaxe au moteur."
    phrase: "Variante du SQL par moteur"
  - affirmation: "Le dialecte est le même pour tous les moteurs SQL."
    reponse: faux
    explication: "Chaque moteur a ses particularités."
    phrase: "Un dialecte remplace le SQL par un autre langage."
---

## Définition

Un **dialecte** est la variante du SQL d'un moteur précis ; Hibernate l'utilise pour générer des requêtes adaptées.

## Analogie

Comme le français du Québec et celui de France : même langue, petites différences.

## En pratique

```properties
# le dialecte est choisi pour MySQL
spring.jpa.database=mysql
```

## Pièges courants

- Un dialecte remplace le SQL par un autre langage.
- Le dialecte est inutile avec JPA.

## À retenir

- Variante du SQL par moteur
- Hibernate le choisit
