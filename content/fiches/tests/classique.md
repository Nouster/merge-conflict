---
mot: CLASSIQUE
titre: École classique
niveau: 2
voir_aussi: [LONDRES, FAKE, ASSERTION]
docs:
  - titre: Martin Fowler – Mocks Aren't Stubs
    url: https://martinfowler.com/articles/mocksArentStubs.html
defis:
  - affirmation: "L'école classique vérifie surtout quels appels ont été faits."
    reponse: faux
    explication: "Elle vérifie surtout l'état obtenu."
    phrase: "L'école classique vérifie surtout l'état obtenu."
  - affirmation: "L'école classique utilise de vrais objets quand c'est possible."
    reponse: vrai
    explication: "Des doublures seulement pour le lent ou l'externe."
    phrase: "L'école classique utilise de vrais objets quand c'est possible."
---

## Définition

L'**école classique** (ou de **Chicago**, de **Détroit**) pratique le TDD avec des **vrais objets** autant que possible, et vérifie l'**état** obtenu plutôt que les appels. Les doublures sont réservées à ce qui est lent ou externe.

## Analogie

Répéter une pièce avec toute la troupe : on regarde si la scène fonctionne, pas qui parle à qui.

## En Java

```java
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class CommandeTest {
    static class Stock { final List<String> reserves = new ArrayList<>(); void reserver(String p) { reserves.add(p); } }
    record Commande(Stock stock) { void passer(String p) { stock.reserver(p); } }

    @Test
    void passerReserveLeStock() {
        Stock stock = new Stock();                       // vrai objet
        new Commande(stock).passer("stylo");
        assertEquals(List.of("stylo"), stock.reserves);  // on vérifie l'état
    }
}
```

## Pièges courants

- Brancher la vraie base de données au nom de « l'école classique » : le lent et l'externe restent simulés.
- Croire que vérifier l'état interdit tout mock.

## À retenir

- L'école classique vérifie surtout l'état obtenu.
- L'école classique utilise de vrais objets quand c'est possible.
