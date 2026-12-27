---
mot: CAPTURE
titre: Capture d'argument
niveau: 2
voir_aussi: [CAPTOR, MOCKITO, SCREENSHOT, ARGUMENT]
docs:
  - titre: Javadoc – Mockito
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html
defis:
  - affirmation: "L'argument capturé se lit ensuite avec `getValue`."
    reponse: vrai
    explication: "Le captor garde la valeur reçue."
    phrase: "Lire ensuite avec `getValue`."
  - affirmation: "La capture est conseillée dans un `when`."
    reponse: faux
    explication: "Elle est faite pour la vérification."
    phrase: "Utiliser la capture dans un `when` au lieu d'un `verify`."
---

## Définition

`capture()` se place dans un `verify` pour **mémoriser l'argument réellement transmis**. On l'examine ensuite avec des assertions précises.

## Analogie

Photographier un colis à la sortie pour vérifier son étiquette à tête reposée.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import java.util.List;
import org.mockito.ArgumentCaptor;
class Demo {
    @SuppressWarnings("unchecked")
    void demo() {
        List<String> liste = mock(List.class);
        liste.add("Ada");
        ArgumentCaptor<String> nom = ArgumentCaptor.forClass(String.class);
        verify(liste).add(nom.capture()); // mémorise l'argument
        assertEquals("Ada", nom.getValue());
    }
}
```

## Pièges courants

- Utiliser la capture dans un `when` au lieu d'un `verify`.
- Capturer un argument qu'une simple égalité suffisait à vérifier.

## À retenir

- Capturer dans le `verify`.
- Lire ensuite avec `getValue`.
