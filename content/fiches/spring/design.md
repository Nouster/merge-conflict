---
mot: DESIGN
titre: "Design (conception)"
niveau: 2
voir_aussi: ["CIRCULAR", "METHOD"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Le patron Page Object encapsule les interactions avec une page."
    reponse: vrai
    explication: "Les tests appellent alors des méthodes plutôt que des sélecteurs."
    phrase: "Un bon design sépare les responsabilités"
  - affirmation: "Le design d'un code se décide toujours après son écriture."
    reponse: faux
    explication: "Il précède en principe l'implémentation."
    phrase: "Croire qu'un bon design évite tout refactoring : le besoin change, le code aussi."
---

## Définition

Conception d'un code ou d'un test : découpage en classes, responsabilités et interactions, **avant** l'implémentation. Un **patron de conception** en est une solution éprouvée.

## Analogie

Le plan d'un immeuble, dessiné avant de poser la première brique.

## En Java

```java
public class PagePanier {
    private final String url = "/panier"; // une page = une classe
}
```

## Pièges courants

- Tout concevoir après coup : corriger la structure coûte plus cher.
- Croire qu'un bon design évite tout refactoring : le besoin change, le code aussi.

## À retenir

- Un bon design sépare les responsabilités
- Un patron est une solution éprouvée à un problème
