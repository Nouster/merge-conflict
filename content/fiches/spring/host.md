---
mot: HOST
titre: "Host (Redis)"
niveau: 3
voir_aussi: ["VARS", "DOWN"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "spring.data.redis.host donne l'adresse du serveur Redis, sans le port."
    reponse: vrai
    explication: "Le port est une propriété à part."
    phrase: "Nom ou IP du serveur"
  - affirmation: "En production, le host doit toujours être localhost."
    reponse: faux
    explication: "C'est l'adresse réelle du serveur."
    phrase: "Laisser `localhost` en production : il désigne toujours la machine elle-même."
---

## Définition

**Adresse** (nom ou IP) de la machine à laquelle l'application se connecte, par exemple Redis.

## Analogie

Comme l'adresse d'un immeuble écrite sur l'enveloppe.

## En pratique

```properties
spring.data.redis.host=localhost
spring.data.redis.port=6379
```

## Pièges courants

- Confondre hôte et port : dans `localhost:8080`, l'hôte est `localhost`.
- Laisser `localhost` en production : il désigne toujours la machine elle-même.

## À retenir

- Nom ou IP du serveur
- Port réglé à part
