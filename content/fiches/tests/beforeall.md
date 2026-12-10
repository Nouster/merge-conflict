---
mot: BEFOREALL
titre: "@BeforeAll"
niveau: 1
voir_aussi: [BEFOREEACH, AFTERALL, FIXTURE]
docs:
  - titre: JUnit 5 – Cycle de vie des tests
    url: https://junit.org/junit5/docs/current/user-guide/#writing-tests-classes-and-methods
defis:
  - affirmation: "`@BeforeAll` tourne avant chaque test."
    reponse: faux
    explication: "Une seule fois, avant tous les tests de la classe."
    phrase: "`@BeforeAll` tourne une seule fois, avant tous les tests."
  - affirmation: "Par défaut, une méthode `@BeforeAll` doit être `static`."
    reponse: vrai
    explication: "Aucun objet de test n'existe encore."
    phrase: "Par défaut, une méthode `@BeforeAll` est `static`."
---

## Définition

`@BeforeAll` marque une méthode lancée **une seule fois**, avant **tous** les tests de la classe. On y met une préparation **coûteuse** et partagée, comme démarrer un serveur. Par défaut, elle doit être `static`.

## Analogie

Allumer le four une fois avant d'enfourner toutes les fournées.

## En Java

```java
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

class CatalogueTest {
    static java.util.List<String> produits;

    @BeforeAll
    static void chargerUneFois() {   // une seule fois pour toute la classe
        produits = java.util.List.of("stylo", "cahier");
    }

    @Test
    void contientStylo() { org.junit.jupiter.api.Assertions.assertTrue(produits.contains("stylo")); }
}
```

## Pièges courants

- Partager par `@BeforeAll` un objet que les tests modifient : ils se gênent entre eux.
- Oublier `static` : JUnit refuse de lancer la classe.

## À retenir

- `@BeforeAll` tourne une seule fois, avant tous les tests.
- Par défaut, une méthode `@BeforeAll` est `static`.
