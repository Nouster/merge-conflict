---
mot: DEFER
titre: "Mono.defer"
niveau: 3
voir_aussi: ["REDUCE", "SCHEDULER"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "Avec defer, le supplier est appelé à chaque abonnement."
    reponse: vrai
    explication: "Le flux est construit au moment de la souscription."
    phrase: "Création à l'abonnement"
  - affirmation: "defer calcule la valeur une seule fois, à la création."
    reponse: faux
    explication: "Elle est recalculée à chaque abonnement."
    phrase: "defer exécute le code tout de suite"
---

## Définition

Crée un **publisher paresseux** : le flux n'est construit qu'au moment où un abonné arrive.

## Analogie

Comme ne préparer le café qu'au moment où le client commande.

## En Java

```java
void demo() {
    Mono<Long> t = Mono.defer(() -> Mono.just(System.currentTimeMillis()));
}
```

## Pièges courants

- defer exécute le code tout de suite
- defer met le flux en cache

## À retenir

- Création à l'abonnement
- Valeur recalculée à chaque abonné
