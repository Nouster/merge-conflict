---
mot: LIQUIBASE
titre: "Liquibase"
niveau: 2
voir_aussi: ["BASELINE", "CONSOLE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Liquibase enregistre chaque changement appliqué pour ne le jouer qu'une fois."
    reponse: vrai
    explication: "Un journal des changements évite de réappliquer les mêmes."
    phrase: "Chaque changement est enregistré une seule fois."
  - affirmation: "Liquibase génère les entités Java à partir de la base."
    reponse: faux
    explication: "Il gère le schéma de la base, pas le code des entités."
    phrase: "Le changelog ne doit pas être modifié après application."
---

## Définition

Outil qui applique des **changements de schéma** versionnés, décrits dans un **changelog**, à chaque démarrage.

## Analogie

Comme un carnet de travaux qui liste chaque modification faite dans la maison, dans l'ordre.

## En pratique

```properties
spring.liquibase.change-log=classpath:db/changelog-master.yaml # fichier des changements
```

## Pièges courants

- Le changelog ne doit pas être modifié après application.
- Ce n'est pas un ORM : il ne gère pas les entités Java.

## À retenir

- Chaque changement est enregistré une seule fois.
- Le format peut être XML, YAML, JSON ou SQL.
