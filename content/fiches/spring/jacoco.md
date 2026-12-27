---
mot: JACOCO
titre: "JaCoCo"
niveau: 2
voir_aussi: ["OPENAPI", "POJO"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Une couverture élevée ne prouve pas que les tests sont bons."
    reponse: vrai
    explication: "Des tests sans vérification peuvent exécuter beaucoup de lignes."
    phrase: "La couverture mesure les lignes exécutées, pas la qualité des tests"
  - affirmation: "JaCoCo corrige automatiquement les lignes non couvertes."
    reponse: faux
    explication: "Il mesure seulement, il ne corrige rien."
    phrase: "Une couverture de 100 % garantit l'absence de bugs"
---

## Définition

Outil qui mesure la **couverture de code** pendant les tests : lignes et branches exécutées. Il produit un rapport HTML.

## Analogie

Un plan de ronde qui montre les pièces non visitées.

## En pratique

```xml
<plugin>
  <groupId>org.jacoco</groupId>
  <!-- mesure la couverture des tests -->
  <artifactId>jacoco-maven-plugin</artifactId>
</plugin>
```

## Pièges courants

- Une couverture de 100 % garantit l'absence de bugs
- JaCoCo exécute les tests à votre place

## À retenir

- La couverture mesure les lignes exécutées, pas la qualité des tests
- Le rapport se génère après les tests
