---
mot: TAGS
titre: "@Tag (JUnit)"
niveau: 2
voir_aussi: ["AFTER", "ORDERED"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Un test étiqueté peut être lancé seul grâce à un filtre."
    reponse: vrai
    explication: "Le build choisit les étiquettes à exécuter."
    phrase: "@Tag sert à filtrer les tests"
  - affirmation: "L'annotation Tag désactive le test pour toujours."
    reponse: faux
    explication: "@Disabled désactive ; Tag sert seulement à filtrer."
    phrase: "Croire qu'une étiquette désactive le test : elle permet seulement de le filtrer."
---

## Définition

Étiquette posée sur un test ou une classe de test, pour **filtrer** les tests à lancer. Elle ne change pas le comportement du test.

## Analogie

Une étiquette de couleur sur des dossiers, pour n'en sortir que certains.

## En Java

```java
@Tag("integration") // ce test ne tourne qu'en intégration
@Test
void sauvegarde() {
}
```

## Pièges courants

- Croire qu'une étiquette désactive le test : elle permet seulement de le filtrer.
- N'en mettre qu'une par habitude : un test peut en porter plusieurs.

## À retenir

- @Tag sert à filtrer les tests
- Le filtre se configure dans Maven ou Gradle
