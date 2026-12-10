---
mot: TIMES
titre: times(n)
niveau: 2
voir_aussi: [VERIFY, NEVER, MOCK]
docs:
  - titre: Mockito – Vérifier le nombre d'appels
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html#exact_verification
defis:
  - affirmation: "`verify(m).f()` accepte que `f` ait été appelée plusieurs fois."
    reponse: faux
    explication: "Sans précision, c'est exactement une fois."
    phrase: "Sans précision, `verify` vérifie un appel et un seul."
  - affirmation: "`atLeast(2)` et `atMost(3)` donnent une marge au lieu d'un nombre exact."
    reponse: vrai
    explication: "Utile quand le nombre exact ne compte pas."
    phrase: "`atLeast` et `atMost` donnent une marge."
---

## Définition

`times(n)` vérifie qu'une méthode d'une doublure a été appelée **exactement n fois**. Sans précision, `verify` sous-entend `times(1)`. Pour une marge : `atLeast(n)`, `atMost(n)`.

## Analogie

Compter les coups de sonnette : deux coups, c'est le facteur.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.mockito.Mockito.*;

class RelanceTest {
    interface Mail { void envoyer(String a); }

    @Test
    void deuxRelances() {
        Mail mail = mock(Mail.class);
        mail.envoyer("ada@ex.fr");
        mail.envoyer("ada@ex.fr");
        verify(mail, times(2)).envoyer("ada@ex.fr");   // exactement deux fois
    }
}
```

## Pièges courants

- Croire que `verify` sans précision accepte plusieurs appels.
- Compter des appels qui ne sont pas le cœur du comportement : le test devient fragile.

## À retenir

- Sans précision, `verify` vérifie un appel et un seul.
- `atLeast` et `atMost` donnent une marge.
