---
mot: ONCLASS
titre: "@ConditionalOnClass"
niveau: 3
voir_aussi: ["CRAC", "CIRCUIT"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "@ConditionalOnClass s'évalue sur le classpath."
    reponse: vrai
    explication: "La condition regarde si la classe est chargeable."
    phrase: "Présence d'une classe sur le classpath"
  - affirmation: "@ConditionalOnClass crée la classe manquante."
    reponse: faux
    explication: "Elle ne fait que tester sa présence."
    phrase: "La confondre avec `@ConditionalOnBean` : elle cherche une classe dans le classpath."
---

## Définition

Annotation de **configuration conditionnelle** qui n'applique une configuration que si une **classe est présente**.

## Analogie

Comme n'acheter une rallonge que si la prise existe déjà.

## En Java

```java
@Configuration
@ConditionalOnClass(DataSource.class)
public class DbConfig { }
```

## Pièges courants

- La confondre avec `@ConditionalOnBean` : elle cherche une classe dans le classpath.
- Oublier la bibliothèque : la configuration est ignorée sans erreur.

## À retenir

- Présence d'une classe sur le classpath
- Typique des auto-configurations
