---
mot: "ASYNC"
titre: "async"
niveau: 1
voir_aussi: ["PATTERN", "ACTOR", "GOF"]
docs:
  - titre: "OMG – Spécification UML"
    url: https://www.omg.org/spec/UML/
defis:
  - affirmation: "Une erreur asynchrone doit être gérée explicitement."
    reponse: vrai
    explication: "Elle n'est pas levée chez l'appelant."
    phrase: "L'appelant continue."
  - affirmation: "Un appel asynchrone bloque jusqu'à la réponse."
    reponse: faux
    explication: "Il continue."
    phrase: "Oublier de gérer les erreurs."
---

## Définition

Un appel **asynchrone** **n'attend pas** la réponse ; elle arrive plus tard.

## Analogie

Envoyer un courriel puis continuer sa journée.

## En Java

```java
class Async {
    void start() {
        java.util.concurrent.CompletableFuture.supplyAsync(() -> 1).thenAccept(System.out::println);   // plus tard
    }
}
```

## Pièges courants

- Oublier de gérer les erreurs.
- Supposer un ordre de fin.

## À retenir

- L'appelant continue.
- La réponse vient par rappel ou futur.
