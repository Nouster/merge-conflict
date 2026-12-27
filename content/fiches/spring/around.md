---
mot: AROUND
titre: "Conseil englobant (AOP)"
niveau: 2
voir_aussi: ["BEFORE", "SORT"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Un conseil englobant doit appeler proceed() pour que la méthode s'exécute."
    reponse: vrai
    explication: "Sans cet appel, la méthode ciblée n'est pas exécutée."
    phrase: "Le conseil englobant contrôle l'appel."
  - affirmation: "Un conseil englobant exécute toujours la méthode, sans contrôle."
    reponse: faux
    explication: "Il décide lui-même d'appeler ou non la méthode."
    phrase: "Oublier proceed() empêche l'exécution de la méthode."
---

## Définition

Conseil AOP qui **enveloppe** la méthode ciblée : il s'exécute avant, décide de l'appeler, puis peut modifier le résultat.

## Analogie

Comme un traducteur qui écoute la question, la transmet, puis reformule la réponse.

## En Java

```java
@Around("execution(* com.app.service.*.*(..))")
public Object chrono(ProceedingJoinPoint pjp) throws Throwable {
    return pjp.proceed(); // exécute la méthode ciblée
}
```

## Pièges courants

- Oublier proceed() empêche l'exécution de la méthode.
- Ce type de conseil peut modifier la valeur de retour.

## À retenir

- Le conseil englobant contrôle l'appel.
- proceed() exécute la méthode ciblée.
