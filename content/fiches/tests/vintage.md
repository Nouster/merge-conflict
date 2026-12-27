---
mot: VINTAGE
titre: "JUnit Vintage"
niveau: 3
voir_aussi: [RUNNER, LAUNCH, SUITE, MAVEN]
docs:
  - titre: "JUnit – User Guide"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Les moteurs Vintage et Jupiter peuvent cohabiter dans un build."
    reponse: vrai
    explication: "La plateforme lance les deux."
    phrase: "Les deux moteurs peuvent tourner dans le même build."
  - affirmation: "Vintage convertit les anciens tests en annotations Jupiter."
    reponse: faux
    explication: "Il les exécute tels quels."
    phrase: "Attendre de lui qu'il ajoute les annotations Jupiter aux anciens tests."
---

## Définition

**Vintage** est le **moteur qui exécute les tests JUnit 3 et 4 sur la JUnit Platform**. Il permet de migrer vers Jupiter petit à petit.

## Analogie

Un adaptateur de prise : l'ancien appareil fonctionne sur la nouvelle installation.

## En pratique

```xml
<!-- exécute les anciens tests JUnit 4 -->
<dependency>
  <groupId>org.junit.vintage</groupId>
  <artifactId>junit-vintage-engine</artifactId>
  <scope>test</scope>
</dependency>
```

## Pièges courants

- Attendre de lui qu'il ajoute les annotations Jupiter aux anciens tests.
- Le garder pour toujours au lieu de finir la migration.

## À retenir

- Vintage pour l'ancien, Jupiter pour le nouveau.
- Les deux moteurs peuvent tourner dans le même build.
