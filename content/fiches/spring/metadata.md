---
mot: METADATA
titre: Metadata
niveau: 3
voir_aussi: [BINDING, PROPERTIES, STARTER]
docs:
  - titre: Spring Boot – Configuration Metadata
    url: https://docs.spring.io/spring-boot/specification/configuration-metadata/index.html
defis:
  - affirmation: "Le fichier de métadonnées est écrit à la main pour chaque propriété."
    reponse: faux
    explication: "Un processeur le génère à la compilation."
    phrase: "Oublier le processeur : les propriétés personnalisées n'apparaissent pas dans l'IDE."
  - affirmation: "`spring-configuration-metadata.json` alimente l'autocomplétion de l'IDE."
    reponse: vrai
    explication: "Il décrit chaque propriété."
    phrase: "Généré, pas écrit à la main."
---

## Définition

Le fichier **`spring-configuration-metadata.json`** **décrit chaque propriété** (nom, type, valeur par défaut, description) pour l'autocomplétion de l'IDE. Il est généré par le processeur de configuration.

## Analogie

Le menu d'un restaurant : il liste les plats et leurs ingrédients, sans les cuisiner.

## En pratique

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-configuration-processor</artifactId>
    <optional>true</optional>
</dependency>
```

## Pièges courants

- Oublier le processeur : les propriétés personnalisées n'apparaissent pas dans l'IDE.
- Le modifier à la main : il est régénéré à la compilation.

## À retenir

- Généré, pas écrit à la main.
- Il alimente l'autocomplétion.
