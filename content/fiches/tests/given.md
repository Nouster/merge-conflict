---
mot: GIVEN
titre: "Given"
niveau: 3
voir_aussi: [THEN, ARRANGE, GHERKIN, MOCKITO]
docs:
  - titre: "Cucumber – Gherkin Reference"
    url: https://cucumber.io/docs/gherkin/reference/
defis:
  - affirmation: "BDDMockito propose `given` à la place de `when`."
    reponse: vrai
    explication: "Le comportement est le même, le vocabulaire change."
    phrase: "BDDMockito offre `given` comme équivalent de `when`."
  - affirmation: "L'action testée doit se trouver dans le contexte de départ."
    reponse: faux
    explication: "Elle appartient à la partie When."
    phrase: "Glisser l'action testée dans la préparation."
---

## Définition

**given** **décrit la situation de départ d'un scénario**, avant l'action testée. C'est la première partie du trio Given, When, Then.

## Analogie

Le décor planté avant que l'acteur entre en scène.

## En Java

```java
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.mock;

import java.util.List;

class Contexte {
    void preparer() {
        List<String> noms = mock(List.class);
        given(noms.size()).willReturn(2); // situation de départ
    }
}
```

## Pièges courants

- Glisser l'action testée dans la préparation.
- Accumuler tant de préconditions qu'on ne sait plus ce qui compte.

## À retenir

- Given pose le contexte, When agit, Then vérifie.
- BDDMockito offre `given` comme équivalent de `when`.
