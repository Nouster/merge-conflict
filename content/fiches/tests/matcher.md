---
mot: MATCHER
titre: Matcher d'argument
niveau: 2
voir_aussi: [ANY, VERIFY, WHEN, CAPTOR]
docs:
  - titre: Mockito – ArgumentMatchers
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/ArgumentMatchers.html
defis:
  - affirmation: "Dans un même appel, on peut mélanger un matcher et une valeur brute."
    reponse: faux
    explication: "Si un argument en utilise un, tous doivent en utiliser."
    phrase: "Dans un appel, soit tous les arguments sont des matchers, soit aucun."
  - affirmation: "`eq(5)` transforme une valeur brute en matcher."
    reponse: vrai
    explication: "Pour respecter la règle « tout ou rien »."
    phrase: "`eq(5)` transforme une valeur brute en matcher."
---

## Définition

Un **matcher** décide si un argument reçu par une doublure **convient** : `eq(5)`, `any()`, `startsWith("A")`, `argThat(…)`. Règle de Mockito : dans un appel, **soit tous** les arguments sont des matchers, **soit aucun**.

## Analogie

Le videur d'une boîte : il ne cherche pas une personne précise, il vérifie un critère (âge, tenue).

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

class VirementTest {
    interface Banque { void virer(String compte, int montant); }

    @Test
    void virementVersUnCompteFrancais() {
        Banque b = mock(Banque.class);
        b.virer("FR76123", 50);
        verify(b).virer(startsWith("FR"), eq(50));   // deux matchers : la règle est respectée
    }
}
```

## Pièges courants

- Écrire `verify(b).virer(anyString(), 50)` : Mockito lève une erreur.
- Utiliser un matcher dans le code de production : il ne sert qu'aux tests.

## À retenir

- Dans un appel, soit tous les arguments sont des matchers, soit aucun.
- `eq(5)` transforme une valeur brute en matcher.
