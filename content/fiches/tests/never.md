---
mot: NEVER
titre: never()
niveau: 2
voir_aussi: [VERIFY, TIMES, MOCK]
docs:
  - titre: Mockito – Vérifier l'absence d'appel
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html#never_verification
defis:
  - affirmation: "`never()` vérifie qu'aucune méthode de la doublure n'a été appelée."
    reponse: faux
    explication: "Seulement la méthode citée ; `verifyNoInteractions` vérifie tout."
    phrase: "`never()` ne vise que la méthode citée."
  - affirmation: "`never()` sert à vérifier un cas d'erreur : un paiement refusé ne doit pas débiter."
    reponse: vrai
    explication: "L'absence d'appel est le résultat attendu."
    phrase: "`never()` sert à vérifier un cas d'erreur."
---

## Définition

`verify(m, never()).f(…)` vérifie qu'une méthode n'a **jamais** été appelée. C'est utile pour les cas d'erreur : une commande refusée ne doit pas être expédiée. Pour vérifier qu'aucune méthode n'a été touchée : `verifyNoInteractions(m)`.

## Analogie

Vérifier que l'alarme n'a pas sonné pendant la nuit.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.Mockito.*;

class PaiementTest {
    interface Banque { void debiter(int montant); }

    @Test
    void carteRefuseeNeDebitePas() {
        Banque banque = mock(Banque.class);
        boolean carteValide = false;
        if (carteValide) banque.debiter(50);
        verify(banque, never()).debiter(anyInt());   // aucun débit
    }
}
```

## Pièges courants

- Croire que `never()` vérifie toutes les méthodes : il ne vise que celle citée.
- Oublier de vérifier l'absence d'effet dans les cas d'erreur.

## À retenir

- `never()` sert à vérifier un cas d'erreur.
- `never()` ne vise que la méthode citée.
