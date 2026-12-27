---
mot: AWAIT
titre: "Attente asynchrone"
niveau: 3
voir_aussi: ["TASK", "LATENCY"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "join() attend la fin du CompletableFuture avant de renvoyer le résultat."
    reponse: vrai
    explication: "Le code appelant est bloqué jusqu'au résultat."
    phrase: "Attente du résultat"
  - affirmation: "join() renvoie le résultat sans jamais attendre."
    reponse: faux
    explication: "Il attend que la valeur soit disponible."
    phrase: "Attendre ne bloque jamais le thread"
---

## Définition

Attendre le **résultat** d'une opération asynchrone avant de poursuivre le code.

## Analogie

Comme attendre au guichet que le document soit imprimé avant de repartir.

## En Java

```java
void demo(CompletableFuture<String> futur) {
    String resultat = futur.join(); // attend ici le résultat
}
```

## Pièges courants

- Attendre ne bloque jamais le thread
- Un future se lit toujours immédiatement

## À retenir

- Attente du résultat
- Bloque le thread appelant
