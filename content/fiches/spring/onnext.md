---
mot: ONNEXT
titre: "onNext"
niveau: 3
voir_aussi: ["TAKE", "SINK"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "onNext peut être appelée plusieurs fois pour un même abonnement."
    reponse: vrai
    explication: "Elle reçoit chaque élément, dans l'ordre."
    phrase: "Un appel par élément"
  - affirmation: "onNext est appelée une seule fois, à la fin du flux."
    reponse: faux
    explication: "C'est onComplete qui marque la fin."
    phrase: "Croire qu'elle n'est appelée qu'une fois : elle l'est pour chaque élément."
---

## Définition

Méthode d'un **Subscriber** appelée pour chaque élément reçu du flux.

## Analogie

Comme le facteur qui dépose chaque lettre dans la boîte.

## En Java

```java
public void onNext(String valeur) {
    System.out.println(valeur); // appelée à chaque élément
}
```

## Pièges courants

- Croire qu'elle n'est appelée qu'une fois : elle l'est pour chaque élément.
- Y faire un appel bloquant : tout le flux attend.

## À retenir

- Un appel par élément
- Ne pas bloquer longtemps dans onNext
