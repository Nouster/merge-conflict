---
mot: ASSERTFALSE
titre: assertFalse
niveau: 2
voir_aussi: [ASSERT, ASSERTTRUE, BOOLEAN, "FALSE"]
docs:
  - titre: Javadoc – Assertions
    url: https://docs.junit.org/current/api/org.junit.jupiter.api/org/junit/jupiter/api/Assertions.html
defis:
  - affirmation: "Un message aide à comprendre pourquoi la vérification a échoué."
    reponse: vrai
    explication: "La valeur booléenne seule dit peu."
    phrase: "Un message aide à comprendre l'échec."
  - affirmation: "La vérification passe quand la condition vaut `true`."
    reponse: faux
    explication: "Elle exige `false`."
    phrase: "La condition doit être fausse."
---

## Définition

`assertFalse` **réussit seulement si la condition vaut `false`**. Ajoutez un message, car l'échec seul ne dit pas quelles valeurs ont été comparées.

## Analogie

Vérifier qu'un voyant d'alarme est bien éteint.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertFalse;

import java.util.List;
import org.junit.jupiter.api.Test;

class PanierTest {
    @Test
    void contientUnArticle() {
        List<String> panier = List.of("livre");
        assertFalse(panier.isEmpty(), "le panier ne devrait pas être vide"); // attend false
    }
}
```

## Pièges courants

- Écrire `assertFalse(a.equals(b))` et perdre les valeurs dans le message.
- Empiler des négations qui rendent la condition illisible.

## À retenir

- La condition doit être fausse.
- Un message aide à comprendre l'échec.
