---
mot: THENRETURN
titre: thenReturn
niveau: 2
voir_aussi: [WHEN, STUB, MOCKITO, THENTHROW]
docs:
  - titre: Mockito – Documentation
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html
defis:
  - affirmation: "Sans `thenReturn`, une méthode de mock qui renvoie un objet lève une exception."
    reponse: faux
    explication: "Elle renvoie une valeur par défaut : `null`, 0, liste vide."
    phrase: "Oublier de programmer une méthode : le mock renvoie `null` et le test casse plus loin."
  - affirmation: "`thenReturn(a, b)` renvoie `a` au premier appel, puis `b`."
    reponse: vrai
    explication: "Une valeur par appel, dans l'ordre."
    phrase: "`thenReturn(a, b)` renvoie une valeur par appel, dans l'ordre."
---

## Définition

`when(…).thenReturn(valeur)` **programme la réponse** d'une doublure : quand on appelle cette méthode avec ces arguments, elle renvoie cette valeur. Avec plusieurs valeurs, elle les renvoie **une par appel**.

## Analogie

Un répondeur : la même annonce à chaque appel, ou une annonce différente selon l'heure.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.*;

class AccueilTest {
    interface Depot { String nom(int id); }

    @Test
    void saluerLeClient() {
        Depot depot = mock(Depot.class);
        when(depot.nom(1)).thenReturn("Ada");          // réponse programmée
        assertEquals("Bonjour Ada", "Bonjour " + depot.nom(1));
    }
}
```

## Pièges courants

- Oublier de programmer une méthode : le mock renvoie `null` et le test casse plus loin.
- Programmer des réponses que le test n'utilise jamais.

## À retenir

- `thenReturn` programme la réponse d'une doublure.
- `thenReturn(a, b)` renvoie une valeur par appel, dans l'ordre.
