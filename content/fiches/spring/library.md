---
mot: LIBRARY
titre: "Dépendance"
niveau: 1
voir_aussi: ["PROJECT", "PATH"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Maven télécharge automatiquement les bibliothèques déclarées dans le POM."
    reponse: vrai
    explication: "Les dépendances déclarées sont résolues par Maven."
    phrase: "Une bibliothèque se déclare"
  - affirmation: "Une bibliothèque doit être copiée à la main dans le code source."
    reponse: faux
    explication: "Maven la récupère automatiquement à partir de sa déclaration."
    phrase: "Une bibliothèque se copie dans les sources"
---

## Définition

Ensemble de classes **réutilisables** qu'un projet importe. Maven les déclare dans le POM.

## Analogie

Comme un kit d'outils qu'on emprunte pour un chantier précis.

## En pratique

```xml
<dependency>
  <!-- bibliothèque ajoutée au projet -->
  <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

## Pièges courants

- Une bibliothèque se copie dans les sources
- Une bibliothèque n'a pas de version

## À retenir

- Une bibliothèque se déclare
- Maven la télécharge
