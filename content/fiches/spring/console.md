---
mot: CONSOLE
titre: "Console H2"
niveau: 2
voir_aussi: ["DIRTY", "GZIP"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "La console H2 est désactivée par défaut dans Spring Boot."
    reponse: vrai
    explication: "Elle doit être activée explicitement."
    phrase: "Désactivée par défaut dans Spring Boot."
  - affirmation: "La console H2 est activée par défaut en production."
    reponse: faux
    explication: "Elle est désactivée par défaut pour éviter l'exposition."
    phrase: "Laisser cette interface ouverte en production expose les données."
---

## Définition

Interface web qui permet d'**explorer** une base H2 embarquée : tables, données, requêtes SQL, pendant le **développement**.

## Analogie

Comme la vitre d'observation d'un laboratoire : on regarde l'intérieur sans y entrer.

## En pratique

```properties
spring.h2.console.enabled=true # interface web à ne pas exposer en production
```

## Pièges courants

- Laisser cette interface ouverte en production expose les données.
- Elle ne fonctionne qu'avec une base H2 embarquée.

## À retenir

- Désactivée par défaut dans Spring Boot.
- À réserver au développement local.
