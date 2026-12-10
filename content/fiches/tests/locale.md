---
mot: LOCALE
titre: Locale (langue et pays)
niveau: 3
voir_aussi: [FUSEAU, FLAKY]
docs:
  - titre: Documentation Java – Locale
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Locale.html
defis:
  - affirmation: "`String.format(\"%.2f\", 3.5)` donne toujours « 3.50 »."
    reponse: faux
    explication: "En français, il donne « 3,50 »."
    phrase: "La locale change le format des nombres et des dates."
  - affirmation: "On passe une `Locale` explicite pour un format stable."
    reponse: vrai
    explication: "`String.format(Locale.ROOT, …)`."
    phrase: "On passe une `Locale` explicite pour un format stable."
---

## Définition

La **locale** (langue et pays) change le **format** des nombres, des dates et des majuscules : `3,50` en France, `3.50` aux États-Unis. Un test qui dépend de la locale de la machine peut échouer sur un autre ordinateur.

## Analogie

Écrire une date sur un formulaire : 03/04 veut dire 3 avril en France, 4 mars aux États-Unis.

## En Java

```java
import java.util.Locale;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class FormatTest {
    @Test
    void prixFormateEnFrancais() {
        assertEquals("3,50", String.format(Locale.FRANCE, "%.2f", 3.5));   // locale explicite
    }
}
```

## Pièges courants

- Formater des nombres sans locale explicite dans du code testé.
- Oublier que `toUpperCase()` dépend aussi de la locale (le « i » turc).

## À retenir

- La locale change le format des nombres et des dates.
- On passe une `Locale` explicite pour un format stable.
