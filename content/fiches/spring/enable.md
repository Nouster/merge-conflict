---
mot: ENABLE
titre: "@Enable…"
niveau: 3
voir_aussi: ["CRON", "TOPIC"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Sans @EnableAsync, les méthodes @Async s'exécutent de façon synchrone."
    reponse: vrai
    explication: "La fonctionnalité d'asynchronisme n'est pas activée."
    phrase: "Placé sur une classe de configuration"
  - affirmation: "@EnableAsync doit être placé sur chaque méthode."
    reponse: faux
    explication: "Il se place sur une classe de configuration."
    phrase: "Répéter l'annotation sur chaque méthode : une seule suffit, sur une classe de configuration."
---

## Définition

**Annotation** qui active une fonctionnalité globale, comme `@EnableAsync` ou `@EnableScheduling`.

## Analogie

Comme l'interrupteur général d'un appartement : tant qu'il est coupé, aucune lampe ne s'allume.

## En Java

```java
@Configuration
@EnableAsync // active @Async pour toute l'appli
public class AppConfig { }
```

## Pièges courants

- Mettre `@Async` sans `@EnableAsync` : la méthode reste synchrone.
- Répéter l'annotation sur chaque méthode : une seule suffit, sur une classe de configuration.

## À retenir

- Placé sur une classe de configuration
- Active une fonctionnalité pour toute l'appli
