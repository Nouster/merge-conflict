---
mot: CONTRAT
titre: Test de contrat
niveau: 3
voir_aussi: [INTEGRATION, DOUBLURE, PYRAMIDE]
docs:
  - titre: Martin Fowler – Contract Test
    url: https://martinfowler.com/bliki/ContractTest.html
  - titre: Pact – Documentation
    url: https://docs.pact.io/
defis:
  - affirmation: "Dans un test de contrat, client et fournisseur vérifient chacun le contrat."
    reponse: vrai
    explication: "Il est partagé."
    phrase: "Le contrat est partagé : client et fournisseur le vérifient chacun."
  - affirmation: "Le contrat doit décrire les détails internes de l'implémentation."
    reponse: faux
    explication: "Seulement ce que le client attend."
    phrase: "Mettre les détails internes d'une implémentation dans le contrat."
---

## Définition

Un **test de contrat** vérifie qu'un client et le fournisseur d'une interface sont d'accord sur le format des échanges. Entre services, des outils comme **Pact** enregistrent les attentes du client et les rejouent contre le fournisseur. En Java, on écrit aussi des contrats d'interface : une classe de test abstraite que **chaque implémentation** doit réussir.

## Analogie

Un cahier des charges signé par l'architecte et le maçon : chacun vérifie de son côté que son travail le respecte, sans attendre que la maison soit finie.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayDeque;
import java.util.Deque;
import java.util.LinkedList;
import org.junit.jupiter.api.Test;

interface Pile {
    void empiler(int x);
    int depiler();
    boolean vide();
}

class PileTableau implements Pile {
    private final Deque<Integer> d = new ArrayDeque<>();
    public void empiler(int x) { d.push(x); }
    public int depiler() { return d.pop(); }
    public boolean vide() { return d.isEmpty(); }
}

class PileChainee implements Pile {
    private final LinkedList<Integer> l = new LinkedList<>();
    public void empiler(int x) { l.addFirst(x); }
    public int depiler() { return l.removeFirst(); }
    public boolean vide() { return l.isEmpty(); }
}

// Le contrat : toute Pile doit réussir ces tests
abstract class ContratPile {
    abstract Pile creer();

    @Test void dernierEntrePremierSorti() {
        Pile p = creer();
        p.empiler(1);
        p.empiler(2);
        assertEquals(2, p.depiler());
    }

    @Test void neuveEstVide() { assertTrue(creer().vide()); }
}

class PileTableauTest extends ContratPile { Pile creer() { return new PileTableau(); } }
class PileChaineeTest extends ContratPile { Pile creer() { return new PileChainee(); } }
```

## Pièges courants

- Tester seulement le client contre une doublure qui ne ressemble plus au vrai fournisseur.
- Mettre les détails internes d'une implémentation dans le contrat.
- Ne lancer les tests de contrat qu'au moment de livrer.

## À retenir

- Le contrat est partagé : client et fournisseur le vérifient chacun.
- En Java : une classe de test abstraite, une sous-classe par implémentation.
- Entre services : Pact ou équivalent.
