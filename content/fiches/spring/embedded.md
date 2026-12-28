---
mot: EMBEDDED
titre: "Base embarquée"
niveau: 1
voir_aussi: ["MYSQL", "DIALECT"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "H2 en mode mémoire perd ses données à l'arrêt."
    reponse: vrai
    explication: "La base vit dans la mémoire de la JVM."
    phrase: "Dans la même JVM"
  - affirmation: "Une base embarquée tourne sur un serveur séparé."
    reponse: faux
    explication: "Elle tourne dans le même processus que l'application."
    phrase: "S'y fier pour tester : son SQL diffère parfois de celui de la vraie base."
---

## Définition

Une base **embarquée** tourne dans la même JVM que l'application ; H2 en est l'exemple le plus courant.

## Analogie

Comme un carnet de notes dans la poche plutôt qu'une bibliothèque à part.

## En pratique

```properties
# base H2 en mémoire, créée au lancement
spring.datasource.url=jdbc:h2:mem:testdb
```

## Pièges courants

- Croire que H2 en mémoire garde ses données : elles disparaissent à l'arrêt.
- S'y fier pour tester : son SQL diffère parfois de celui de la vraie base.

## À retenir

- Dans la même JVM
- Idéale pour les tests
