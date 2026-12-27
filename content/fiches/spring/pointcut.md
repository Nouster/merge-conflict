---
mot: POINTCUT
titre: "Pointcut"
niveau: 2
voir_aussi: ["AOP", "CASCADING"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "Un pointcut désigne les méthodes auxquelles un conseil s'applique."
    reponse: vrai
    explication: "Il sélectionne les points d'exécution concernés."
    phrase: "Le pointcut choisit, le conseil agit."
  - affirmation: "Un pointcut est un conseil qui exécute du code."
    reponse: faux
    explication: "Il décide où l'on agit, le conseil fait l'action."
    phrase: "Une expression trop large applique le conseil partout."
---

## Définition

Expression qui **sélectionne** les points d'exécution où un conseil AOP doit s'appliquer, par exemple les méthodes d'un package.

## Analogie

Comme un panneau qui indique quelles rues sont concernées par une limitation de vitesse.

## En Java

```java
@Pointcut("execution(* com.app.service.*.*(..))") // cible les méthodes du service
public void services() {
}
```

## Pièges courants

- Une expression trop large applique le conseil partout.
- Un pointcut ne fait rien seul : il faut un conseil qui l'utilise.

## À retenir

- Le pointcut choisit, le conseil agit.
- execution(...) cible les méthodes.
