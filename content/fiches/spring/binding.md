---
mot: BINDING
titre: Binding
niveau: 3
voir_aussi: [PROPERTIES, VALUE, RELAXED]
docs:
  - titre: Spring Boot – Type-safe Configuration Properties
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html#features.external-config.typesafe-configuration-properties
defis:
  - affirmation: "Le binding de propriétés se fait toujours en texte, sans conversion de type."
    reponse: faux
    explication: "Spring convertit en entier, durée, liste, selon le type du champ."
    phrase: "Oublier `@EnableConfigurationProperties` ou le scan : la classe n'est pas remplie."
  - affirmation: "`@ConfigurationProperties(prefix = \"mail\")` lie les clés `mail.*` aux champs d'une classe."
    reponse: vrai
    explication: "C'est le principe."
    phrase: "Des propriétés typées dans une classe."
---

## Définition

Le **binding** **convertit des propriétés en champs typés** : `@ConfigurationProperties(prefix = "mail")` remplit une classe à partir des clés `mail.*`. Un `port=abc` pour un `int` fait échouer le démarrage.

## Analogie

Un formulaire dont chaque case est contrôlée : la date doit être une date, le nombre un nombre.

## En Java

```java
@ConfigurationProperties(prefix = "mail")
record MailProps(String hote, int port) { }      // mail.hote, mail.port
```

## Pièges courants

- Oublier `@EnableConfigurationProperties` ou le scan : la classe n'est pas remplie.
- Un type qui ne convient pas : `BindException` au démarrage.

## À retenir

- Des propriétés typées dans une classe.
- Un échec de conversion arrête le démarrage.
