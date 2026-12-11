---
mot: DECISION
titre: Couverture de décision
niveau: 2
voir_aussi: [CONDITION, PARTIELLE, COUVERTURE]
docs:
  - titre: Wikipédia – Couverture de code
    url: https://fr.wikipedia.org/wiki/Couverture_de_code
defis:
  - affirmation: "Couvrir toutes les lignes garantit de couvrir toutes les décisions."
    reponse: faux
    explication: "Un `if` sans `else` peut être couvert en ligne et pas en décision."
    phrase: "Chaque `if` doit être vrai une fois et faux une fois."
  - affirmation: "La couverture de décision demande que chaque `if` soit vrai une fois et faux une fois."
    reponse: vrai
    explication: "Les deux sorties sont parcourues."
    phrase: "La couverture de lignes ne garantit pas celle des décisions."
---

## Définition

La **couverture de décision** (ou de branches) demande que chaque `if`, `while` ou `switch` prenne **chacune de ses issues** au moins une fois. C'est plus exigeant que la couverture des lignes.

## Analogie

Un carrefour : pour le connaître, il faut l'avoir pris à gauche et à droite.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class LivraisonTest {
    static int frais(int total) {
        int frais = 5;
        if (total > 50) frais = 0;   // décision : il faut un test vrai ET un test faux
        return frais;
    }

    @Test void grosPanier() { assertEquals(0, frais(80)); }
    @Test void petitPanier() { assertEquals(5, frais(20)); }
}
```

## Pièges courants

- Croire que 100 % des lignes veut dire 100 % des branches.
- Oublier le cas où le `if` est faux quand il n'a pas de `else`.

## À retenir

- Chaque `if` doit être vrai une fois et faux une fois.
- La couverture de lignes ne garantit pas celle des décisions.
