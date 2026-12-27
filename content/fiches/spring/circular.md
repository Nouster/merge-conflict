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
    phrase: "Une dépendance en boucle fonctionne toujours"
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

- Une dépendance en boucle fonctionne toujours
- Il suffit d'ajouter @Lazy pour tout accepter

## À retenir

- Refactorer en extrayant la dépendance commune
- Le contournement par configuration est à éviter
