---
mot: PINNING
titre: "Version figée"
niveau: 3
voir_aussi: ["CLOUD", "IMAGE"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Une version déclarée dans le pom passe avant la version du BOM."
    reponse: vrai
    explication: "La déclaration explicite l'emporte sur la gestion du BOM."
    phrase: "Un BOM fournit des versions compatibles"
  - affirmation: "Un BOM interdit de déclarer une version explicitement."
    reponse: faux
    explication: "On peut surcharger une version ponctuellement."
    phrase: "Figer une version et l'oublier : les correctifs de sécurité n'arrivent plus."
---

## Définition

Fixer une **version précise** d'une dépendance au lieu de la laisser à la gestion du BOM. Utile pour éviter une mise à jour surprise, mais à justifier.

## Analogie

Épingler une recette au tableau pour garder toujours la même version.

## En pratique

```xml
<dependency>
  <groupId>com.exemple</groupId>
  <artifactId>lib</artifactId>
  <version>1.2.3</version> <!-- version figée explicitement -->
</dependency>
```

## Pièges courants

- Figer une version et l'oublier : les correctifs de sécurité n'arrivent plus.
- Choisir une version non prévue par le BOM : elle peut être incompatible avec le reste.

## À retenir

- Un BOM fournit des versions compatibles
- Une version figée doit être réévaluée
