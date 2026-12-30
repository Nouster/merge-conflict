---
mot: CLOUD
titre: "Spring Cloud"
niveau: 3
voir_aussi: ["PINNING", "LOADER"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Spring Cloud fournit des outils pour les systèmes distribués."
    reponse: vrai
    explication: "Configuration, découverte et résilience en font partie."
    phrase: "Spring Cloud vise les architectures distribuées"
  - affirmation: "Spring Cloud est obligatoire pour démarrer une appli Boot."
    reponse: faux
    explication: "Une appli Boot fonctionne sans Spring Cloud."
    phrase: "Le prendre pour un hébergeur : Spring Cloud est un ensemble de bibliothèques."
---

## Définition

Projet Spring pour les **systèmes distribués** : configuration centralisée, découverte de services, résilience. Ses starters s'appellent `spring-cloud-starter-...`.

## Analogie

Une boîte à outils commune pour un réseau de magasins.

## En pratique

```xml
<dependency>
  <groupId>org.springframework.cloud</groupId>
  <artifactId>spring-cloud-starter-config</artifactId> <!-- config centralisée -->
</dependency>
```

## Pièges courants

- Le prendre pour un hébergeur : Spring Cloud est un ensemble de bibliothèques.
- L'ajouter à toute appli Boot : il ne sert qu'aux systèmes à plusieurs services.

## À retenir

- Spring Cloud vise les architectures distribuées
- Ses versions suivent un release train
