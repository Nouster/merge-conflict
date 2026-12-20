---
mot: SOURCE
titre: Source de propriétés
niveau: 3
voir_aussi: [ORDRE, ENVIRONNEMENT, ACTUATOR]
docs:
  - titre: Spring Boot – Externalized Configuration
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "Une valeur de configuration ne peut venir que du fichier `application.properties`."
    reponse: faux
    explication: "Elle peut venir d'une variable, d'un argument ou d'un service."
    phrase: "Ajouter une source sans savoir où elle se place dans l'ordre."
  - affirmation: "`/actuator/env` indique de quelle source vient chaque propriété."
    reponse: vrai
    explication: "Il liste les sources."
    phrase: "Origine d'une valeur."
---

## Définition

Une **source de propriétés** est **l'origine d'une valeur** de configuration : fichier, variable d'environnement, ligne de commande, serveur de configuration. Spring les superpose dans un ordre précis.

## Analogie

Les étagères d'une cuisine : une même épice peut être au placard, dans le tiroir ou sur la table.

## En Java

```java
@Configuration
@PropertySource("classpath:smtp.properties")     // ajoute une source
class MailConfig { }
```

## Pièges courants

- Ajouter une source sans savoir où elle se place dans l'ordre.
- Oublier qu'`@PropertySource` ne lit pas les fichiers YAML.

## À retenir

- Origine d'une valeur.
- Elles se superposent dans un ordre.
