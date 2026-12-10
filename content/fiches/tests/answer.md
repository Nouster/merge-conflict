---
mot: ANSWER
titre: Answer (réponse calculée)
niveau: 2
voir_aussi: [THENRETURN, MOCKITO, FAKE]
docs:
  - titre: Mockito – Réponses avec Answer
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html#answer_stubs
defis:
  - affirmation: "`thenAnswer` renvoie toujours la même valeur."
    reponse: faux
    explication: "Elle calcule la réponse à partir des arguments reçus."
    phrase: "Une `Answer` calcule la réponse à partir des arguments."
  - affirmation: "Si une `Answer` devient compliquée, un fake est souvent plus clair."
    reponse: vrai
    explication: "Une vraie petite classe."
    phrase: "Une `Answer` compliquée gagne à devenir un fake."
---

## Définition

Une **`Answer`** calcule la réponse d'une doublure **à partir des arguments** reçus : `thenAnswer(inv -> inv.getArgument(0))` renvoie l'objet reçu, comme un dépôt qui sauve et rend l'entité.

## Analogie

Un perroquet : il répète ce qu'on lui dit, ce n'est jamais la même phrase.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

class DepotTest {
    interface Depot { String sauver(String client); }

    @Test
    void sauverRendLeClient() {
        Depot depot = mock(Depot.class);
        when(depot.sauver(anyString())).thenAnswer(inv -> inv.getArgument(0));   // renvoie l'argument
        assertEquals("Ada", depot.sauver("Ada"));
    }
}
```

## Pièges courants

- Mettre de la logique compliquée dans une `Answer`.
- Utiliser `thenAnswer` quand une valeur fixe suffit.

## À retenir

- Une `Answer` calcule la réponse à partir des arguments.
- Une `Answer` compliquée gagne à devenir un fake.
