---
mot: "NULL"
titre: "Null"
niveau: 1
voir_aussi: [ASSERTNULL, EMPTY, CRASH]
docs:
  - titre: "MDN – null"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null
defis:
  - affirmation: "`assertNull` permet de vérifier une absence de valeur."
    reponse: vrai
    explication: "C'est l'assertion JUnit dédiée."
    phrase: "`null` signifie qu'aucun objet n'est désigné."
  - affirmation: "`null` et une chaîne vide sont la même valeur."
    reponse: faux
    explication: "Une chaîne vide est un objet bien réel."
    phrase: "Confondre `null` avec une chaîne vide : ce sont deux valeurs différentes."
---

## Définition

`null` est la valeur d'une référence qui **ne désigne aucun objet**. Elle signale une absence, et l'oublier provoque des plantages que les tests doivent attraper.

## Analogie

Une étiquette de casier sans casier derrière : on peut la lire, mais il n'y a rien à ouvrir.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertNull;
import java.util.HashMap;
import org.junit.jupiter.api.Test;

class AbsenceTest {
    @Test
    void cleInconnue() {
        assertNull(new HashMap<String, String>().get("x")); // aucune valeur
    }
}
```

## Pièges courants

- Confondre `null` avec une chaîne vide : ce sont deux valeurs différentes.
- Appeler une méthode sur `null` : Java lève une `NullPointerException`.

## À retenir

- `null` signifie qu'aucun objet n'est désigné.
- `assertNull` et `assertNotNull` le vérifient.
