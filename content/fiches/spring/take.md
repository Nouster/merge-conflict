---
mot: TAKE
titre: "take (Reactor)"
niveau: 3
voir_aussi: ["SINK", "ONNEXT"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Après take(n), le flux se termine après n éléments."
    reponse: vrai
    explication: "L'opérateur annule la source une fois le quota atteint."
    phrase: "take(n) garde les n premiers"
  - affirmation: "take(3) garde les trois derniers éléments du flux."
    reponse: faux
    explication: "C'est un opérateur qui prend le début du flux."
    phrase: "Croire que `take(3)` garde les derniers : il garde les premiers."
---

## Définition

Opérateur Reactor qui ne laisse passer que les **n premiers éléments** du flux, puis termine.

## Analogie

Comme ne prendre que les trois premières parts d'un gâteau.

## En Java

```java
void demo() {
    Flux<Integer> trois = Flux.range(1, 100).take(3); // 1, 2, 3 puis fin
}
```

## Pièges courants

- Croire que `take(3)` garde les derniers : il garde les premiers.
- Oublier qu'il arrête la source : elle est annulée après le troisième élément.

## À retenir

- take(n) garde les n premiers
- Le flux se termine après n éléments
