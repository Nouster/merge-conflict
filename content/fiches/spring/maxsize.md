---
mot: MAXSIZE
titre: "Taille maximale de cache"
niveau: 3
voir_aussi: ["HIT", "EVICT"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Un cache sans limite peut grossir indéfiniment en mémoire."
    reponse: vrai
    explication: "Sans plafond, rien ne retire les anciennes entrées."
    phrase: "Borner le cache en entrées"
  - affirmation: "Un cache sans limite ne consomme jamais de mémoire."
    reponse: faux
    explication: "Il grossit au fil des entrées ajoutées."
    phrase: "Laisser un cache sans limite : il finit par remplir la mémoire."
---

## Définition

Nombre maximal d'**entrées** qu'un cache garde avant d'en évincer.

## Analogie

Comme une étagère de cuisine : quand elle est pleine, on range le moins utilisé ailleurs.

## En pratique

```properties
spring.cache.caffeine.spec=maximumSize=500
```

## Pièges courants

- Croire qu'il se compte en mégaoctets : c'est un nombre d'entrées.
- Laisser un cache sans limite : il finit par remplir la mémoire.

## À retenir

- Borner le cache en entrées
- Les entrées inutiles sont retirées
