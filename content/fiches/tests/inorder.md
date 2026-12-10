---
mot: INORDER
titre: InOrder
niveau: 2
voir_aussi: [VERIFY, MOCKITO, TIMES]
docs:
  - titre: Mockito – Vérification dans l'ordre
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html#in_order_verification
defis:
  - affirmation: "`verify` seul vérifie aussi l'ordre des appels."
    reponse: faux
    explication: "Non : il faut un objet `InOrder`."
    phrase: "`verify` seul ne vérifie pas l'ordre : il faut `InOrder`."
  - affirmation: "On réserve `InOrder` aux cas où l'ordre compte vraiment."
    reponse: vrai
    explication: "Sinon le test devient fragile."
    phrase: "On réserve `InOrder` aux cas où l'ordre compte vraiment."
---

## Définition

`InOrder` vérifie que des appels ont eu lieu **dans un ordre précis**, sur une ou plusieurs doublures. Par défaut, `verify` ne regarde que la présence d'un appel, pas sa position.

## Analogie

Une recette : battre les œufs avant de les mettre au four, pas l'inverse.

## En Java

```java
import org.junit.jupiter.api.Test;
import org.mockito.InOrder;
import static org.mockito.Mockito.*;

class CommandeTest {
    interface Stock { void reserver(); }
    interface Banque { void debiter(); }

    @Test
    void reserverAvantDeDebiter() {
        Stock stock = mock(Stock.class);
        Banque banque = mock(Banque.class);
        stock.reserver();
        banque.debiter();
        InOrder ordre = inOrder(stock, banque);
        ordre.verify(stock).reserver();   // d'abord…
        ordre.verify(banque).debiter();   // …ensuite
    }
}
```

## Pièges courants

- Vérifier l'ordre de tous les appels : le moindre changement casse le test.
- Croire que `verify` vérifie déjà l'ordre.

## À retenir

- `verify` seul ne vérifie pas l'ordre : il faut `InOrder`.
- On réserve `InOrder` aux cas où l'ordre compte vraiment.
