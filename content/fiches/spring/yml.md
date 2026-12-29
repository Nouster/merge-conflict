---
mot: YML
titre: "application.yml"
niveau: 3
voir_aussi: ["PROBES", "LOGGERS"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "En YAML, l'indentation définit la hiérarchie des clés."
    reponse: vrai
    explication: "Les sous-clés sont indentées sous leur parent."
    phrase: "L'indentation porte la hiérarchie"
  - affirmation: "YAML utilise des tabulations pour structurer les clés."
    reponse: faux
    explication: "YAML interdit les tabulations pour l'indentation."
    phrase: "Indenter avec une tabulation : YAML la refuse."
---

## Définition

Fichier de configuration de Spring Boot au format **YAML**, qui organise les propriétés en **arborescence indentée**. Il peut remplacer `application.properties`.

## Analogie

Un classeur avec des intercalaires, plutôt qu'une liste de post-its.

## En pratique

```yaml
server:
  port: 8080 # port HTTP de l'appli
spring:
  application:
    name: catalogue
```

## Pièges courants

- Indenter avec une tabulation : YAML la refuse.
- Oublier les guillemets autour de `no` ou `010` : la valeur peut être mal comprise.

## À retenir

- L'indentation porte la hiérarchie
- Les espaces comptent, pas les tabulations
