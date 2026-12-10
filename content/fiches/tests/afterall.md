---
mot: AFTERALL
titre: "@AfterAll"
niveau: 1
voir_aussi: [BEFOREALL, AFTEREACH]
docs:
  - titre: JUnit 5 – Cycle de vie des tests
    url: https://junit.org/junit5/docs/current/user-guide/#writing-tests-classes-and-methods
defis:
  - affirmation: "`@AfterAll` tourne après chaque test."
    reponse: faux
    explication: "Une seule fois, à la fin de tous les tests."
    phrase: "`@AfterAll` tourne une seule fois, à la fin de tous les tests."
  - affirmation: "`@AfterAll` ferme ce que `@BeforeAll` a ouvert."
    reponse: vrai
    explication: "Ils vont par paire."
    phrase: "`@AfterAll` ferme ce que `@BeforeAll` a ouvert."
---

## Définition

`@AfterAll` marque une méthode lancée **une seule fois**, après **tous** les tests de la classe. Elle libère ce qu'on avait préparé une fois pour toutes avec `@BeforeAll` : un serveur, une connexion.

## Analogie

Éteindre le four une fois toutes les fournées sorties.

## En Java

```java
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;

class ServeurTest {
    static StringBuilder serveur;

    @BeforeAll
    static void demarrer() { serveur = new StringBuilder("démarré"); }

    @AfterAll
    static void arreter() { serveur = null; }   // une fois, à la toute fin
}
```

## Pièges courants

- Confondre `@AfterAll` (une fois) et `@AfterEach` (après chaque test).
- Oublier `static` sur la méthode.

## À retenir

- `@AfterAll` tourne une seule fois, à la fin de tous les tests.
- `@AfterAll` ferme ce que `@BeforeAll` a ouvert.
