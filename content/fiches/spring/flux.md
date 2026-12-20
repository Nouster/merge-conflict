---
mot: FLUX
titre: Flux
niveau: 3
voir_aussi: [MONO, WEBFLUX, BACKPRESSURE]
docs:
  - titre: Project Reactor – Flux
    url: https://projectreactor.io/docs/core/release/reference/coreFeatures/flux.html
defis:
  - affirmation: "Un `Flux` contient forcément un nombre fini d'éléments."
    reponse: faux
    explication: "Il peut être infini, comme un flux d'événements en direct."
    phrase: "Le traiter comme une liste en mémoire : les éléments arrivent plus tard."
  - affirmation: "Un `Flux` émet de zéro à plusieurs valeurs."
    reponse: vrai
    explication: "Il se termine ou non."
    phrase: "Zéro à plusieurs valeurs, dans le temps."
---

## Définition

Un **`Flux<T>`** est un **flux réactif de zéro à plusieurs valeurs** émises au fil du temps. Il peut se terminer ou ne jamais finir. Comme `Mono`, il est paresseux : on s'y abonne.

## Analogie

Un robinet : l'eau arrive goutte à goutte, tant qu'on ne ferme pas.

## En Java

```java
Flux<Integer> nombres = Flux.range(1, 3).map(n -> n * 2);   // 2, 4, 6
nombres.subscribe(System.out::println);
```

## Pièges courants

- Le traiter comme une liste en mémoire : les éléments arrivent plus tard.
- Oublier le cas infini : il faut un `take(n)` ou une condition d'arrêt.

## À retenir

- Zéro à plusieurs valeurs, dans le temps.
- Il peut ne jamais se terminer.
