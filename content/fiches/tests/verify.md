---
mot: VERIFY
titre: verify (Mockito)
niveau: 2
voir_aussi: [MOCK, MOCKITO, WHEN]
docs:
  - titre: Javadoc – Mockito
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html
defis:
  - affirmation: "Vérifier un appel qu'on a soi-même programmé avec `when` teste Mockito, pas son code."
    reponse: vrai
    explication: "Cette vérification n'apporte rien."
    phrase: "Vérifier un appel qu'on a soi-même programmé avec `when` : on teste Mockito, pas son code."
  - affirmation: "`verify` ne permet pas de contrôler le nombre d'appels."
    reponse: faux
    explication: "`never()` et `times(n)` le permettent."
    phrase: "`never()`, `times(n)` pour le nombre."
---

## Définition

**`verify`** contrôle, après l'action testée, qu'une doublure **a bien été appelée**, avec quels arguments et combien de fois. C'est ce qui fait d'une doublure un **mock**.

## Analogie

Vérifier sur le relevé bancaire que le virement est bien parti, au bon destinataire et une seule fois.

## En Java

```java
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;

import org.junit.jupiter.api.Test;

interface Mailer {
    void envoyer(String adresse);
}

class Inscription {
    private final Mailer mailer;
    Inscription(Mailer mailer) { this.mailer = mailer; }
    void inscrire(String adresse) {
        if (adresse.contains("@")) mailer.envoyer(adresse);
    }
}

class InscriptionTest {
    @Test
    void envoieUnMailDeBienvenue() {
        Mailer mailer = mock(Mailer.class);
        new Inscription(mailer).inscrire("ada@exemple.fr");
        verify(mailer).envoyer("ada@exemple.fr");
    }

    @Test
    void nEnvoieRienSiAdresseInvalide() {
        Mailer mailer = mock(Mailer.class);
        new Inscription(mailer).inscrire("ada");
        verify(mailer, never()).envoyer("ada"); // l'appel n'a jamais eu lieu
    }
}
```

## Pièges courants

- Vérifier chaque appel interne : le test casse au moindre refactoring.
- Vérifier un appel qu'on a soi-même programmé avec `when` : on teste Mockito, pas son code.

## À retenir

- Contrôle qu'un appel a eu lieu.
- `never()`, `times(n)` pour le nombre.
