---
mot: CAPTOR
titre: ArgumentCaptor
niveau: 2
voir_aussi: [VERIFY, MOCK, MOCKITO]
docs:
  - titre: Javadoc – Mockito
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html
defis:
  - affirmation: "Un `ArgumentCaptor` sert à programmer une réponse avec `when`."
    reponse: faux
    explication: "Il sert à examiner un argument, après coup."
    phrase: "S'en servir pour programmer une réponse avec `when` : il sert à examiner, après coup."
  - affirmation: "Quand un simple `equals` suffit, on peut vérifier l'argument sans captor."
    reponse: vrai
    explication: "`verify(depot).enregistrer(new Commande(...))`."
    phrase: "Capturer alors qu'un simple `equals` suffirait : `verify(depot).enregistrer(new Commande(\"Ada\", 42))`."
---

## Définition

Un **`ArgumentCaptor`** **attrape l'argument** passé à une doublure, pour l'examiner ensuite. Utile quand le code crée lui-même l'objet envoyé : on ne peut pas le comparer d'avance, mais on peut vérifier ses champs.

## Analogie

Intercepter une lettre au bureau de poste pour vérifier ce qu'elle contient, avant de la laisser partir.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;

import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;

record Commande(String client, int montant) {}

interface Depot {
    void enregistrer(Commande commande);
}

class Caisse {
    private final Depot depot;
    Caisse(Depot depot) { this.depot = depot; }
    void payer(String client, int montant) { depot.enregistrer(new Commande(client, montant)); }
}

class CaisseTest {
    @Test
    void enregistreLaCommande() {
        Depot depot = mock(Depot.class);
        new Caisse(depot).payer("Ada", 42);

        ArgumentCaptor<Commande> captor = ArgumentCaptor.forClass(Commande.class);
        verify(depot).enregistrer(captor.capture()); // attrape l'objet envoyé
        assertEquals(42, captor.getValue().montant());
    }
}
```

## Pièges courants

- S'en servir pour programmer une réponse avec `when` : il sert à examiner, après coup.
- Capturer alors qu'un simple `equals` suffirait : `verify(depot).enregistrer(new Commande("Ada", 42))`.

## À retenir

- Attrape l'argument reçu par une doublure.
- Avec `verify`, puis `getValue()`.
