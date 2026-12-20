---
mot: JUNIT
titre: JUnit
niveau: 2
voir_aussi: [ASSERTJ, MOCKBEAN, SLICE]
docs:
  - titre: JUnit 5 – User Guide
    url: https://junit.org/junit5/docs/current/user-guide/
defis:
  - affirmation: "JUnit sert à lancer l'application Spring Boot."
    reponse: faux
    explication: "Il sert à écrire et exécuter des tests."
    phrase: "Oublier `@Test` : la méthode n'est jamais exécutée."
  - affirmation: "`spring-boot-starter-test` embarque JUnit, Mockito et AssertJ."
    reponse: vrai
    explication: "C'est le lot de test standard."
    phrase: "Cadre d'exécution des tests."
---

## Définition

**JUnit** est le **cadre de tests Java** : `@Test` marque une méthode, le cadre l'exécute et rapporte les échecs. Spring Boot l'embarque avec son starter de test.

## Analogie

Un arbitre : il lance chaque épreuve, note les réussites, signale les fautes.

## En Java

```java
class CalculTest {
    @Test
    void additionne() { assertEquals(4, 2 + 2); }
}
```

## Pièges courants

- Oublier `@Test` : la méthode n'est jamais exécutée.
- Faire dépendre un test d'un autre : l'ordre n'est pas garanti.

## À retenir

- Cadre d'exécution des tests.
- Inclus dans le starter de test.
