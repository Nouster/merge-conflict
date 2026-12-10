---
mot: THENTHROW
titre: thenThrow
niveau: 2
voir_aussi: [WHEN, THENRETURN, STUB]
docs:
  - titre: Mockito – Programmer une exception
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html#stubbing_with_exceptions
defis:
  - affirmation: "Pour tester une panne réseau, il faut couper le réseau."
    reponse: faux
    explication: "`thenThrow` simule la panne."
    phrase: "`thenThrow` simule une panne sans en provoquer une vraie."
  - affirmation: "Pour une méthode `void`, on écrit `doThrow(…).when(mock).methode()`."
    reponse: vrai
    explication: "`when(…)` ne marche pas sur un `void`."
    phrase: "Pour une méthode `void`, on utilise `doThrow(…).when(mock)`."
---

## Définition

`when(…).thenThrow(exception)` programme une doublure pour qu'elle **lève une exception**. On teste ainsi la **réaction** du code à une panne (réseau, base, fichier) sans provoquer de vraie panne.

## Analogie

Un exercice d'évacuation : on simule l'incendie pour voir si chacun sait réagir.

## En Java

```java
import java.io.IOException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.*;

class MeteoTest {
    interface Api { int temperature() throws IOException; }

    static String afficher(Api api) {
        try { return api.temperature() + " °C"; } catch (IOException e) { return "indisponible"; }
    }

    @Test
    void apiEnPanne() throws IOException {
        Api api = mock(Api.class);
        when(api.temperature()).thenThrow(new IOException());   // panne simulée
        assertEquals("indisponible", afficher(api));
    }
}
```

## Pièges courants

- Écrire `when(mock.methodeVoid())` : ça ne compile pas, il faut `doThrow`.
- Lever une exception vérifiée que la méthode ne déclare pas : Mockito refuse.

## À retenir

- `thenThrow` simule une panne sans en provoquer une vraie.
- Pour une méthode `void`, on utilise `doThrow(…).when(mock)`.
