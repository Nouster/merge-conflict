---
mot: AOP
titre: "AOP (programmation orientée aspect)"
niveau: 2
voir_aussi: ["POINTCUT", "PREAUTH"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "Un appel interne à une classe peut contourner un aspect Spring."
    reponse: vrai
    explication: "Il ne passe pas par le proxy, donc l'aspect n'intervient pas."
    phrase: "Un aspect sépare le transversal du métier."
  - affirmation: "L'AOP exige de modifier chaque méthode à la main."
    reponse: faux
    explication: "C'est justement ce qu'elle évite."
    phrase: "Un aspect ne s'applique qu'aux appels passant par le proxy."
---

## Définition

Technique qui ajoute un **comportement transversal** (journalisation, sécurité, transactions) autour des méthodes, **sans modifier** leur code.

## Analogie

Comme un contrôle qualité posé à la sortie de chaque chaîne, sans toucher aux machines.

## En Java

```java
@Aspect
public class JournalAspect {
    @Before("execution(* com.app.service.*.*(..))") // avant chaque méthode
    public void tracer() {
    }
}
```

## Pièges courants

- Un aspect ne s'applique qu'aux appels passant par le proxy.
- Un appel interne à la même classe contourne l'aspect.

## À retenir

- Un aspect sépare le transversal du métier.
- Les pointcuts décident où il s'applique.
