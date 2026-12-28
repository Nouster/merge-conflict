---
mot: DELAY
titre: "Delay (Reactor)"
niveau: 3
voir_aussi: ["REACTOR", "NETTY"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Mono.delay n'immobilise pas le thread appelant."
    reponse: vrai
    explication: "Le délai est géré de façon non bloquante."
    phrase: "Le délai ne bloque pas le thread"
  - affirmation: "Mono.delay bloque le thread pendant toute l'attente."
    reponse: faux
    explication: "C'est Thread.sleep qui bloque, pas Mono.delay."
    phrase: "Croire que `Mono.delay` bloque : le thread reste libre pendant l'attente."
---

## Définition

Opérateur réactif qui **émet un élément après un délai**, sans bloquer le thread. `Mono.delay` renvoie un Mono qui se termine après le temps donné.

## Analogie

Une sonnette différée : le message arrive plus tard, sans que la personne attende à la porte.

## En Java

```java
public Mono<Long> attendre() {
    return Mono.delay(Duration.ofSeconds(2)); // émet après 2 secondes
}
```

## Pièges courants

- Croire que `Mono.delay` bloque : le thread reste libre pendant l'attente.
- Le remplacer par `Thread.sleep` : le thread est alors immobilisé.

## À retenir

- Le délai ne bloque pas le thread
- Le résultat arrive plus tard, en flux
