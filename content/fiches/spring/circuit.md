---
mot: CIRCUIT
titre: "Circuit breaker"
niveau: 3
voir_aussi: ["SCHEDULER", "SCALE"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "Un circuit breaker ouvert renvoie un repli sans appeler le service."
    reponse: vrai
    explication: "Il évite de solliciter un service déjà en panne."
    phrase: "Ouvert = appels coupés"
  - affirmation: "Un circuit breaker répare automatiquement le service distant."
    reponse: faux
    explication: "Il protège l'appelant, sans réparer."
    phrase: "Croire qu'il répare le service en panne : il cesse seulement de l'appeler un moment."
---

## Définition

Mécanisme qui **coupe les appels** vers un service défaillant après plusieurs échecs, puis réessaie.

## Analogie

Comme un disjoncteur électrique qui saute quand la ligne surchauffe.

## En Java

```java
@CircuitBreaker(name = "paiement", fallbackMethod = "repli")
public String payer() { return "ok"; }
```

## Pièges courants

- Croire qu'il répare le service en panne : il cesse seulement de l'appeler un moment.
- Oublier les timeouts : un appel trop lent doit aussi compter comme un échec.

## À retenir

- Ouvert = appels coupés
- Un repli répond à la place
