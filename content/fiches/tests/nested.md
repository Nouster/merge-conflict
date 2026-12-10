---
mot: NESTED
titre: "@Nested"
niveau: 1
voir_aussi: [CAS, DISPLAYNAME, BEFOREEACH]
docs:
  - titre: JUnit 5 – Tests imbriqués
    url: https://junit.org/junit5/docs/current/user-guide/#writing-tests-nested
defis:
  - affirmation: "Une classe `@Nested` doit être `static`."
    reponse: faux
    explication: "Au contraire : elle doit être une classe interne non statique."
    phrase: "Une classe `@Nested` est une classe interne non statique."
  - affirmation: "`@Nested` groupe les tests d'une même situation de départ."
    reponse: vrai
    explication: "« Quand le panier est vide »…"
    phrase: "`@Nested` groupe les tests d'une même situation."
---

## Définition

`@Nested` place une **classe de test dans une autre** pour **grouper** les cas d'une même situation : « quand le panier est vide », « quand il contient un article ». Chaque groupe peut avoir sa propre préparation.

## Analogie

Les tiroirs d'une commode : un tiroir par catégorie.

## En Java

```java
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class PanierTest {
    @Nested
    class QuandIlEstVide {   // classe interne, non statique
        @Test
        void totalVautZero() { assertEquals(0, new java.util.ArrayList<Integer>().size()); }
    }
}
```

## Pièges courants

- Imbriquer sur trop de niveaux : on se perd dans les groupes.
- Déclarer la classe `static` : JUnit ne la voit plus comme groupe imbriqué.

## À retenir

- `@Nested` groupe les tests d'une même situation.
- Une classe `@Nested` est une classe interne non statique.
