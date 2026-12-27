---
mot: DISABLED
titre: "@Disabled (JUnit 5)"
niveau: 2
voir_aussi: ["FILTER", "LOB"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "@Disabled empêche l'exécution d'un test."
    reponse: vrai
    explication: "Le test est sauté mais reste dans le code."
    phrase: "Test sauté, pas supprimé"
  - affirmation: "@Disabled fait réussir le test."
    reponse: faux
    explication: "Le test est simplement sauté, ni réussi ni échoué."
    phrase: "@Disabled supprime le test du code."
---

## Définition

**@Disabled** marque un test ou une classe de test à ne pas exécuter, tout en gardant son code.

## Analogie

Comme une étiquette « hors service » posée sur une machine, sans la retirer de l'atelier.

## En Java

```java
class PaiementTest {
    @Disabled("en attente de l'API bancaire") // test sauté, pas supprimé
    @Test
    void paieCarteValide() {}
}
```

## Pièges courants

- @Disabled supprime le test du code.
- @Disabled fait passer le test au vert.

## À retenir

- Test sauté, pas supprimé
- Compté comme ignoré dans le rapport
