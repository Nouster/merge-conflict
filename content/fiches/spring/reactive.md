---
mot: REACTIVE
titre: "Programmation réactive"
niveau: 3
voir_aussi: ["KAFKA", "TAKE"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Un Mono émet au plus une valeur, un Flux en émet plusieurs."
    reponse: vrai
    explication: "Mono et Flux sont les deux types de base de Reactor."
    phrase: "Pas de thread bloqué pendant l'attente"
  - affirmation: "Le code réactif bloque toujours un thread en attendant."
    reponse: faux
    explication: "Le but est justement de ne pas bloquer."
    phrase: "Pas de thread bloqué pendant l'attente"
---

## Définition

Style où le code **réagit aux flux de données** au lieu de bloquer un thread en attendant.

## Analogie

Comme un restaurant à service à table : le serveur dépose le plat et repart, sans attendre devant le client.

## En Java

```java
void demo() {
    Mono<String> nom = Mono.just("Ada");
    Mono<Integer> taille = nom.map(String::length);
}
```

## Pièges courants

- En attendre toujours plus de vitesse : le gain vient quand beaucoup d'appels attendent.
- Appeler `block()` : le thread s'arrête et l'intérêt disparaît.

## À retenir

- Pas de thread bloqué pendant l'attente
- Mono pour 0 ou 1 valeur, Flux pour plusieurs
