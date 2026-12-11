---
mot: LONDRES
titre: École de Londres
niveau: 2
voir_aussi: [CLASSIQUE, MOCK, OUTSIDEIN]
docs:
  - titre: Martin Fowler – Mocks Aren't Stubs
    url: https://martinfowler.com/articles/mocksArentStubs.html
defis:
  - affirmation: "L'école de Londres préfère les vrais objets aux mocks."
    reponse: faux
    explication: "C'est l'inverse : elle utilise beaucoup de mocks."
    phrase: "L'école de Londres utilise beaucoup de mocks."
  - affirmation: "L'école de Londres vérifie surtout les échanges entre objets."
    reponse: vrai
    explication: "Qui appelle qui, avec quoi."
    phrase: "L'école de Londres vérifie surtout les échanges entre objets."
---

## Définition

L'**école de Londres** (ou « mockiste ») pratique le TDD avec **beaucoup de mocks** : chaque classe est testée seule, et on vérifie surtout les **échanges** entre objets. Elle va souvent de pair avec l'outside-in.

## Analogie

Répéter une pièce scène par scène, avec des doublures à la place des autres acteurs.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.mockito.Mockito.*;

class CommandeTest {
    interface Stock { void reserver(String produit); }
    record Commande(Stock stock) { void passer(String p) { stock.reserver(p); } }

    @Test
    void passerReserveLeStock() {
        Stock stock = mock(Stock.class);
        new Commande(stock).passer("stylo");
        verify(stock).reserver("stylo");   // style Londres : on vérifie l'échange
    }
}
```

## Pièges courants

- Mocker tout, même les objets simples : les tests cassent à chaque réorganisation.
- Croire qu'une école est la bonne et l'autre la mauvaise : on les mélange souvent.

## À retenir

- L'école de Londres utilise beaucoup de mocks.
- L'école de Londres vérifie surtout les échanges entre objets.
