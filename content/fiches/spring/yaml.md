---
mot: YAML
titre: YAML
niveau: 1
voir_aussi: [PROPERTIES, PROFIL, VALUE]
docs:
  - titre: Spring Boot – Working with YAML
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "En YAML, on peut indenter avec des tabulations."
    reponse: faux
    explication: "Seuls les espaces sont valides."
    phrase: "Indenter avec une tabulation : le fichier est refusé."
  - affirmation: "`application.yml` a le même rôle que `application.properties`."
    reponse: vrai
    explication: "Seule la syntaxe change."
    phrase: "Indentation = hiérarchie."
---

## Définition

**YAML** est un **format de configuration à indentation** : les niveaux de `server.port` se lisent comme `server:` puis `port:` indenté. Boot le lit dans `application.yml`.

## Analogie

Un plan d'organisation : chaque retrait montre qui dépend de qui.

## En pratique

```yaml
server:
  port: 8081
spring:
  application:
    name: demo
```

## Pièges courants

- Indenter avec une tabulation : le fichier est refusé.
- Décaler d'un espace de trop : la clé change de parent.

## À retenir

- Indentation = hiérarchie.
- Même rôle que `.properties`.
