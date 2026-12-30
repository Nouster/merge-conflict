---
mot: REACTOR
titre: "Reactor"
niveau: 3
voir_aussi: ["DELAY", "NETTY"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Un Mono contient au plus un élément."
    reponse: vrai
    explication: "C'est la différence avec Flux."
    phrase: "Mono : zéro ou un, Flux : plusieurs"
  - affirmation: "Un Flux ne peut contenir qu'un seul élément."
    reponse: faux
    explication: "Flux peut en contenir plusieurs, c'est Mono qui en a au plus un."
    phrase: "Confondre `Mono` et `Flux` : le premier donne au plus un élément, le second zéro à plusieurs."
---

## Définition

Bibliothèque réactive de Spring : `Mono` représente **zéro ou un** élément, `Flux` **une suite** d'éléments. Les appels sont non bloquants.

## Analogie

Un tapis roulant : les colis arrivent quand ils sont prêts, sans attendre à la porte.

## En Java

```java
public void exemples() {
    Mono<String> nom = Mono.just("Alice"); // un seul élément
    Flux<Integer> nombres = Flux.just(1, 2, 3); // une suite
}
```

## Pièges courants

- Confondre `Mono` et `Flux` : le premier donne au plus un élément, le second zéro à plusieurs.
- Oublier de s'abonner : rien ne s'exécute.

## À retenir

- Mono : zéro ou un, Flux : plusieurs
- Rien ne se passe sans souscription
