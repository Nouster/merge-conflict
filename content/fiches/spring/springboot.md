---
mot: SPRINGBOOT
titre: Spring Boot
niveau: 1
voir_aussi: [SPRING, STARTER, TOMCAT, APPLICATION]
docs:
  - titre: Spring Boot
    url: https://spring.io/projects/spring-boot
defis:
  - affirmation: "Spring Boot remplace le framework Spring."
    reponse: faux
    explication: "Il l'utilise : il ne fait que configurer à ta place."
    phrase: "Croire qu'il remplace Spring : Boot s'appuie dessus."
  - affirmation: "Avec Spring Boot, un `main` suffit pour démarrer une application web."
    reponse: vrai
    explication: "Serveur et configuration sont automatiques."
    phrase: "Spring + configuration automatique + serveur embarqué."
---

## Définition

**Spring Boot** ajoute au framework Spring une **configuration automatique** et un serveur embarqué : un `main` suffit pour démarrer. Il choisit des réglages par défaut raisonnables que l'on peut changer.

## Analogie

Une cuisine équipée en kit : tout est monté, on garde le droit de changer une pièce.

## En Java

```java
@SpringBootApplication
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}
```

## Pièges courants

- Croire qu'il remplace Spring : Boot s'appuie dessus.
- Croire que les réglages par défaut sont figés : on les change dans `application.properties`.

## À retenir

- Spring + configuration automatique + serveur embarqué.
- Un `main` pour démarrer.
