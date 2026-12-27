---
mot: MATCHERS
titre: "Argument matchers"
niveau: 3
voir_aussi: [ANY, CAPTOR, MOCKITO, EXPECT]
docs:
  - titre: "Javadoc – ArgumentMatchers"
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/ArgumentMatchers.html
defis:
  - affirmation: "Avec un matcher, une valeur exacte s'écrit avec `eq`."
    reponse: vrai
    explication: "Tous les arguments doivent être des matchers."
    phrase: "Entourer les valeurs exactes avec `eq`."
  - affirmation: "On peut mêler librement matchers et valeurs brutes."
    reponse: faux
    explication: "Mockito lève une exception."
    phrase: "Mêler un matcher et une valeur brute : Mockito lève `InvalidUseOfMatchersException`."
---

## Définition

Les matchers **décrivent les arguments acceptés au lieu d'exiger une valeur exacte**. Dans un appel Mockito, si l'un des arguments est un matcher, tous doivent l'être.

## Analogie

Un videur qui demande « un adulte avec billet » plutôt qu'un nom précis.

## En Java

```java
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

interface Depot {
    int stock(String ville, String article);
}

class Stubs {
    Depot depot = mock(Depot.class);
    { when(depot.stock(eq("Lyon"), anyString())).thenReturn(3); } // tous matchers
}
```

## Pièges courants

- Mêler un matcher et une valeur brute : Mockito lève `InvalidUseOfMatchersException`.
- Mettre `any()` partout : le test n'attrape plus un mauvais argument.

## À retenir

- Entourer les valeurs exactes avec `eq`.
- Choisir le matcher le plus précis possible.
