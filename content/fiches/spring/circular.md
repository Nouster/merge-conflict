---
mot: CIRCULAR
titre: "Dépendance circulaire"
niveau: 2
voir_aussi: ["PERMITALL", "SORTING"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Depuis Spring Boot 2.6, les boucles de beans sont refusées par défaut."
    reponse: vrai
    explication: "Le démarrage échoue lorsqu'une boucle est détectée."
    phrase: "Refactorer en extrayant la dépendance commune"
  - affirmation: "Une dépendance circulaire est acceptée par défaut depuis Spring Boot 2.6."
    reponse: faux
    explication: "Spring Boot 2.6 l'interdit par défaut."
    phrase: "Compter sur Spring pour la résoudre : depuis Boot 2.6, le démarrage échoue."
---

## Définition

Situation où deux beans (ou plus) dépendent l'un de l'autre en boucle. Depuis **Spring Boot 2.6**, Spring la refuse par défaut au démarrage.

## Analogie

Deux personnes qui attendent chacune que l'autre parte en premier.

## En Java

```java
@Service
public class ServiceA {
    private final ServiceB b; // ServiceB demande ServiceA : boucle
    public ServiceA(ServiceB b) { this.b = b; }
}
```

## Pièges courants

- Compter sur Spring pour la résoudre : depuis Boot 2.6, le démarrage échoue.
- Poser `@Lazy` pour passer : cela cache un découpage à revoir.

## À retenir

- Refactorer en extrayant la dépendance commune
- Le contournement par configuration est à éviter
