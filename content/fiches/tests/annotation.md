---
mot: ANNOTATION
titre: Annotation de test
niveau: 1
voir_aussi: [JUNIT, ASSERTION]
docs:
  - titre: JUnit 5 User Guide – Annotations
    url: https://docs.junit.org/5.13.0/user-guide/#writing-tests-annotations
  - titre: The Java Tutorials – Annotations
    url: https://docs.oracle.com/javase/tutorial/java/annotations/
defis:
  - affirmation: "Une méthode de test sans `@Test` n'est jamais lancée, sans aucun signalement."
    reponse: vrai
    explication: "Le test semble absent, pas en échec."
    phrase: "Oublier `@Test` : la méthode n'est jamais lancée, et rien ne le signale."
  - affirmation: "`org.junit.Test` est l'annotation de JUnit 5."
    reponse: faux
    explication: "C'est celle de JUnit 4 ; JUnit 5 utilise `org.junit.jupiter.api.Test`."
    phrase: "Importer `org.junit.Test` (JUnit 4) dans un projet JUnit 5."
---

## Définition

Une **annotation** est une étiquette ajoutée au code avec `@`. JUnit 5 s'en sert pour savoir quoi faire : `@Test` marque un test, `@BeforeEach` et `@AfterEach` encadrent chaque test, `@Disabled` le désactive, `@DisplayName` lui donne un nom lisible, `@Tag` permet de trier les tests.

## Analogie

Les étiquettes « fragile » ou « haut » sur un carton de déménagement : le carton ne change pas, mais les déménageurs savent comment le traiter.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

class ListeTest {
    private List<String> liste;

    @BeforeEach
    void preparer() {
        liste = new ArrayList<>();
    }

    @AfterEach
    void nettoyer() {
        liste.clear();
    }

    @Test
    @DisplayName("une liste neuve est vide")
    @Tag("rapide")
    void neuveEstVide() {
        assertTrue(liste.isEmpty());
    }

    @Test
    @Disabled("en attente du ticket #42")
    void pasEncorePret() {
    }
}
```

## Pièges courants

- Oublier `@Test` : la méthode n'est jamais lancée, et rien ne le signale.
- Laisser des tests `@Disabled` pour toujours.
- Importer `org.junit.Test` (JUnit 4) dans un projet JUnit 5.

## À retenir

- `@Test` : c'est un test.
- `@BeforeEach` / `@AfterEach` : avant et après chaque test.
- `@DisplayName` et `@Tag` : lisibilité et tri.
