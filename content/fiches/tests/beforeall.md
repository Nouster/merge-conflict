---
mot: BEFOREALL
titre: "@BeforeAll"
niveau: 2
voir_aussi: [AFTERALL, AFTEREACH, SETUP, LIFECYCLE]
docs:
  - titre: "JUnit – User Guide"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Partager un objet modifiable entre tests menace leur isolation."
    reponse: vrai
    explication: "Un test peut altérer les suivants."
    phrase: "Partager un objet modifiable que les tests altèrent."
  - affirmation: "`@BeforeAll` s'exécute avant chaque test."
    reponse: faux
    explication: "C'est le rôle de `@BeforeEach`."
    phrase: "Une fois par classe."
---

## Définition

`@BeforeAll` marque une méthode exécutée **une seule fois, avant tous les tests de la classe**. Elle sert aux préparations coûteuses, là où `@BeforeEach` recommence avant chaque test.

## Analogie

Monter la scène avant le festival, et non entre deux chansons.

## En Java

```java
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

class CatalogueTest {
    static java.util.List<String> catalogue;

    @BeforeAll // une seule fois
    static void charger() {
        catalogue = java.util.List.of("A", "B");
    }

    @Test
    void nonVide() { org.junit.jupiter.api.Assertions.assertFalse(catalogue.isEmpty()); }
}
```

## Pièges courants

- Oublier `static` avec le cycle de vie par défaut.
- Partager un objet modifiable que les tests altèrent.

## À retenir

- Une fois par classe.
- `static`, sauf en `PER_CLASS`.
