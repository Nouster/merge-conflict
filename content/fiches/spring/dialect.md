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
    phrase: "Croire qu'il remplace le SQL : il l'adapte au moteur utilisé."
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

- Croire qu'il remplace le SQL : il l'adapte au moteur utilisé.
- Le fixer à la main sans raison : Hibernate le devine d'après la base.

## À retenir

- Variante du SQL par moteur
- Hibernate le choisit
