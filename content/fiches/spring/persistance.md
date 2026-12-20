---
mot: PERSISTANCE
titre: Persistance
niveau: 2
voir_aussi: [ENTITY, TABLE, JPA]
docs:
  - titre: Jakarta Persistence – Specification
    url: https://jakarta.ee/specifications/persistence/
defis:
  - affirmation: "Les données d'une application survivent à son redémarrage sans rien faire."
    reponse: faux
    explication: "Elles disparaissent si on ne les enregistre pas dans un stockage durable."
    phrase: "Tester avec une base en mémoire et oublier de passer à une base durable en production."
  - affirmation: "Une base H2 en mémoire perd ses données à l'arrêt de l'application."
    reponse: vrai
    explication: "Elle n'est pas durable."
    phrase: "Conserver au-delà de la vie du programme."
---

## Définition

La **persistance** est le fait de **conserver les données au-delà de la vie du programme**, dans une base ou un fichier. JPA (« Java Persistence API ») en porte le nom.

## Analogie

Écrire sur un cahier plutôt que sur un tableau blanc qu'on efface chaque soir.

## En pratique

```properties
# base en mémoire : perdue à l'arrêt
spring.datasource.url=jdbc:h2:mem:test
# base dans un fichier : conservée
# spring.datasource.url=jdbc:h2:file:./data/chats
```

## Pièges courants

- Tester avec une base en mémoire et oublier de passer à une base durable en production.
- Croire qu'une variable `static` est de la persistance : elle disparaît à l'arrêt.

## À retenir

- Conserver au-delà de la vie du programme.
- Une base en mémoire n'est pas durable.
