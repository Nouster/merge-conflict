---
mot: ASPECT
titre: "Aspect (AOP)"
niveau: 2
voir_aussi: ["LIFECYCLE", "FILTER"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Un aspect s'applique à des méthodes sans être codé dedans."
    reponse: vrai
    explication: "Les advices sont appliqués autour des points de coupe."
    phrase: "Comportement transverse"
  - affirmation: "Un aspect modifie le code source des méthodes ciblées."
    reponse: faux
    explication: "Il est appliqué à l'exécution via un proxy."
    phrase: "Croire qu'il modifie le code source : Spring passe par un proxy."
---

## Définition

Un **aspect** regroupe un comportement transverse, comme la journalisation, et l'applique à des points du code via des advices.

## Analogie

Comme un vigile posté à toutes les portes d'un bâtiment, sans toucher aux bureaux.

## En Java

```java
@Aspect
@Component
public class Journal {
    @Before("execution(* com.exemple.service.*.*(..))") // avant chaque méthode du service
    public void tracer() {}
}
```

## Pièges courants

- Y mettre de la logique métier : un aspect sert aux besoins communs, comme les logs.
- Croire qu'il modifie le code source : Spring passe par un proxy.

## À retenir

- Comportement transverse
- Appliqué via des pointcuts
