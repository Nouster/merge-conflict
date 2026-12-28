---
mot: ADVISOR
titre: "Advisor (AOP)"
niveau: 3
voir_aussi: ["BOUND", "CONSTRAINT"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Un advisor combine un pointcut et un advice."
    reponse: vrai
    explication: "Le pointcut choisit les méthodes, l'advice définit l'action."
    phrase: "Le pointcut choisit, l'advice agit"
  - affirmation: "Un advisor est uniquement une annotation de classe."
    reponse: faux
    explication: "C'est un objet qui associe pointcut et advice."
    phrase: "Le confondre avec une classe `@Aspect` : Spring en tire un ou plusieurs advisors."
---

## Définition

Objet AOP qui **associe un pointcut** (où agir) à un **advice** (quoi faire). Spring AOP l'utilise pour intercepter des appels de beans.

## Analogie

Un contrat de garde : il dit quels couloirs surveiller et quoi faire en cas d'alerte.

## En Java

```java
@Bean
public DefaultPointcutAdvisor journal(MonAdvice advice) {
    return new DefaultPointcutAdvisor(new MonPointcut(), advice); // associe les deux
}
```

## Pièges courants

- Le confondre avec une classe `@Aspect` : Spring en tire un ou plusieurs advisors.
- Oublier le pointcut : l'advice seul ne dit pas quelles méthodes viser.

## À retenir

- Le pointcut choisit, l'advice agit
- Spring AOP passe par un proxy
