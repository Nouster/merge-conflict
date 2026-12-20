---
mot: POOL
titre: Pool de connexions
niveau: 3
voir_aussi: [HIKARI, CACHE, TRANSACTION]
docs:
  - titre: HikariCP – README
    url: https://github.com/brettwooldridge/HikariCP
defis:
  - affirmation: "Un pool ouvre une nouvelle connexion à chaque requête."
    reponse: faux
    explication: "Il réutilise un petit nombre de connexions déjà ouvertes."
    phrase: "Un pool énorme : la base sature de connexions."
  - affirmation: "Un pool trop petit fait attendre les requêtes."
    reponse: vrai
    explication: "Elles se mettent en file pour obtenir une connexion."
    phrase: "Connexions réutilisées, en nombre limité."
---

## Définition

Un **pool de connexions** est **une réserve de connexions à la base, déjà ouvertes et réutilisées**. Ouvrir une connexion est coûteux ; le pool en prête une et la reprend.

## Analogie

Un parc de vélos en libre-service : on en prend un et on le rend, sans en fabriquer un à chaque trajet.

## En pratique

```properties
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.connection-timeout=30000
```

## Pièges courants

- Un pool énorme : la base sature de connexions.
- Garder une transaction ouverte pendant un appel réseau : la connexion reste immobilisée.

## À retenir

- Connexions réutilisées, en nombre limité.
- Pas plus grand que ce que la base supporte.
