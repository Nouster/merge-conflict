---
mot: HIKARI
titre: HikariCP
niveau: 3
voir_aussi: [POOL, DATASOURCE, CACHE]
docs:
  - titre: HikariCP – Configuration
    url: https://github.com/brettwooldridge/HikariCP#gear-configuration-knobs-baby
defis:
  - affirmation: "Spring Boot utilise par défaut le pool DBCP2 d'Apache."
    reponse: faux
    explication: "Il utilise HikariCP par défaut."
    phrase: "Garder la taille par défaut sans mesurer : elle peut être trop petite sous charge."
  - affirmation: "`maximum-pool-size` règle le nombre maximal de connexions de HikariCP."
    reponse: vrai
    explication: "C'est son réglage principal."
    phrase: "Le pool par défaut de Boot."
---

## Définition

**HikariCP** est le **pool de connexions utilisé par défaut** par Spring Boot. Rapide et léger, il se règle avec `spring.datasource.hikari.*`. « Hikari » veut dire « lumière » en japonais.

## Analogie

Un vestiaire bien organisé : les clients obtiennent leur casier sans faire la queue.

## En pratique

```properties
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.minimum-idle=2
```

## Pièges courants

- Garder la taille par défaut sans mesurer : elle peut être trop petite sous charge.
- Un délai d'attente trop long : les requêtes patientent au lieu d'échouer vite.

## À retenir

- Le pool par défaut de Boot.
- Régler `maximum-pool-size`.
