---
mot: FAILSAFE
titre: "Fail-safe (repli sûr)"
niveau: 2
voir_aussi: ["TIMEOUT", "THROTTLE"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Un repli sûr renvoie une réponse dégradée quand un service échoue."
    reponse: vrai
    explication: "L'application continue de répondre, même partiellement."
    phrase: "Préférer une réponse dégradée à une erreur totale."
  - affirmation: "Un repli sûr corrige la panne du service distant."
    reponse: faux
    explication: "Il contourne la panne sans la réparer."
    phrase: "Le repli sûr n'est pas une correction : la panne reste là."
---

## Définition

Principe où, en cas de panne d'un service, l'application **retombe sur une réponse dégradée** plutôt que de planter.

## Analogie

Comme un ascenseur qui se bloque en position sûre au lieu de tomber.

## En Java

```java
@CircuitBreaker(name = "catalogue", fallbackMethod = "repli")
public String lire(long id) {
    return "appel distant"; // en cas d'échec, repli() est appelée
}
```

## Pièges courants

- Le repli sûr n'est pas une correction : la panne reste là.
- Une valeur par défaut trompeuse peut cacher un vrai problème.

## À retenir

- Préférer une réponse dégradée à une erreur totale.
- Resilience4j propose des fallbacks pour cela.
