---
mot: BEFOREEACH
titre: "@BeforeEach"
niveau: 1
voir_aussi: [ANNOTATION, JUNIT, FIXTURE]
docs:
  - titre: Guide utilisateur JUnit 5
    url: https://junit.org/junit5/docs/current/user-guide/
defis:
  - affirmation: "`@BeforeEach` est lancée avant chaque test."
    reponse: vrai
    explication: "Chaque test part d'un état neuf."
    phrase: "Lancée avant chaque test."
  - affirmation: "`@BeforeEach` et `@BeforeAll` font la même chose."
    reponse: faux
    explication: "`@BeforeAll` est lancée une seule fois pour toute la classe."
    phrase: "Confondre avec `@BeforeAll`, lancé une seule fois pour toute la classe."
---

## Définition

**`@BeforeEach`** marque une méthode que JUnit lance **avant chaque test** de la classe. On y prépare des objets neufs, pour que chaque test parte du même état, sans dépendre des autres.

## Analogie

Remettre les pièces sur l'échiquier avant chaque partie : aucune partie ne commence avec les pièces de la précédente.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class PanierTest {
    private List<String> panier;

    @BeforeEach
    void preparer() {
        panier = new ArrayList<>(); // un panier neuf avant chaque test
    }

    @Test
    void ajouteUnArticle() {
        panier.add("clavier");
        assertEquals(1, panier.size());
    }
}
```

## Pièges courants

- Mettre la préparation dans un champ `static` : l'état passe d'un test à l'autre.
- Confondre avec `@BeforeAll`, lancé une seule fois pour toute la classe.

## À retenir

- Lancée avant chaque test.
- Chaque test part d'un état neuf.
