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
    phrase: "Copier ses sources dans le projet : on la déclare plutôt en dépendance."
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

- Copier ses sources dans le projet : on la déclare plutôt en dépendance.
- Oublier sa version : une mise à jour peut casser le code.

## À retenir

- Une bibliothèque se déclare
- Maven la télécharge
