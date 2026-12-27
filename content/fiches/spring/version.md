---
mot: VERSION
titre: "Version"
niveau: 1
voir_aussi: ["PROJECT", "CONFIG"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Spring Boot 3 exige au minimum Java 17 pour fonctionner."
    reponse: vrai
    explication: "C'est la contrainte officielle de la branche 3.x."
    phrase: "Une version identifie une édition"
  - affirmation: "Spring Boot 3 fonctionne avec Java 8 sans restriction."
    reponse: faux
    explication: "Spring Boot 3 exige au moins Java 17."
    phrase: "La version est facultative dans un POM"
---

## Définition

Identifiant d'une **édition** d'un logiciel, souvent au format majeur.mineur.correctif.

## Analogie

Comme l'édition d'un livre : 2e édition corrigée, 3e édition enrichie.

## En pratique

```xml
<project>
  <version>1.0.0</version> <!-- version du projet -->
</project>
```

## Pièges courants

- La version est facultative dans un POM
- La version est toujours un nombre seul

## À retenir

- Une version identifie une édition
- Le format majeur.mineur.correctif
