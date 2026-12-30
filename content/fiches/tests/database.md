---
mot: DATABASE
titre: Base de données en test
niveau: 2
voir_aussi: [ISOLATION, FAKE, SEED]
docs:
  - titre: "Testcontainers – Databases"
    url: https://java.testcontainers.org/modules/databases/
defis:
  - affirmation: "Un test d'intégration peut utiliser une vraie base jetable."
    reponse: vrai
    explication: "Testcontainers la fournit."
    phrase: "Test d'intégration : une vraie base jetable."
  - affirmation: "Un test unitaire a besoin d'une base démarrée."
    reponse: faux
    explication: "Une doublure la remplace."
    phrase: "Test unitaire : une doublure remplace la base."
---

## Définition

La **database** est une dépendance lente et pleine d'état : un test unitaire la remplace par une doublure. Un test d'intégration en utilise une vraie, **jetable et remise à zéro**, pour vérifier les requêtes.

## Analogie

Une cuisine d'entraînement : vrais ustensiles, mais on jette tout après l'exercice.

## En pratique

```properties
# src/test/resources/application-test.properties (Spring Boot)
# PostgreSQL jetable démarré par Testcontainers
spring.datasource.url=jdbc:tc:postgresql:16:///boutique
spring.jpa.hibernate.ddl-auto=create-drop
# garder cette source au lieu d'une base embarquée
spring.test.database.replace=none
```

## Pièges courants

- Partager une même base entre développeurs : les tests se gênent.
- Valider des requêtes sur H2 alors que la production tourne sur PostgreSQL.

## À retenir

- Test unitaire : une doublure remplace la base.
- Test d'intégration : une vraie base jetable.
