---
mot: ASSERTTRUE
titre: assertTrue
niveau: 1
voir_aussi: [ASSERTION, ASSERTEQUALS, ECHEC]
docs:
  - titre: JUnit 5 – Assertions
    url: https://junit.org/junit5/docs/current/user-guide/#writing-tests-assertions
defis:
  - affirmation: "`assertTrue(a == b)` donne un message d'échec aussi clair que `assertEquals(a, b)`."
    reponse: faux
    explication: "Il dit seulement « expected true »."
    phrase: "Pour comparer deux valeurs, `assertEquals` donne un meilleur message."
  - affirmation: "`assertTrue` accepte un message en dernier argument."
    reponse: vrai
    explication: "Il s'affiche si le test échoue."
    phrase: "On ajoute un message en dernier argument."
---

## Définition

`assertTrue(condition)` vérifie qu'une **condition booléenne est vraie**. Son contraire est `assertFalse`. Pour comparer deux valeurs, `assertEquals` donne un meilleur message.

## Analogie

Une case à cocher sur une liste de contrôle : oui ou non.

## En Java

```java
import java.util.List;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ListeTest {
    @Test
    void contientLeNom() {
        List<String> noms = List.of("Ada", "Linus");
        assertTrue(noms.contains("Ada"), "Ada devrait être dans la liste");   // message en dernier
    }
}
```

## Pièges courants

- Utiliser `assertTrue(a.equals(b))` au lieu de `assertEquals` : le message d'échec ne dit rien.
- Oublier le message : « expected true » ne dit pas ce qui manquait.

## À retenir

- On ajoute un message en dernier argument.
- Pour comparer deux valeurs, `assertEquals` donne un meilleur message.
