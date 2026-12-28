---
mot: REDIS
titre: "Redis"
niveau: 3
voir_aussi: ["POSTGRES", "GATEWAY"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Redis stocke les données en mémoire, avec une persistance optionnelle."
    reponse: vrai
    explication: "Cela le rend très rapide pour un cache."
    phrase: "Clé-valeur en mémoire"
  - affirmation: "Redis est une base relationnelle avec des jointures SQL."
    reponse: faux
    explication: "Il manipule des paires clé-valeur, sans jointures."
    phrase: "L'utiliser comme une base relationnelle : il n'a ni tables ni jointures."
---

## Définition

Base **clé-valeur en mémoire**, souvent utilisée comme cache partagé entre instances.

## Analogie

Comme un tableau blanc partagé : tout le monde lit la même note, très vite.

## En pratique

```properties
spring.data.redis.host=localhost # serveur Redis
spring.data.redis.port=6379
```

## Pièges courants

- Croire qu'il travaille sur disque : il garde ses données en mémoire.
- L'utiliser comme une base relationnelle : il n'a ni tables ni jointures.

## À retenir

- Clé-valeur en mémoire
- Très rapide, souvent en cache
