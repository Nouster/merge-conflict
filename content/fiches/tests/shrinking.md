---
mot: SHRINKING
titre: Shrinking
niveau: 3
voir_aussi: [PROPERTY, JQWIK, MINIMAL]
docs:
  - titre: jqwik – Shrinking
    url: https://jqwik.net/docs/current/user-guide.html#result-shrinking
defis:
  - affirmation: "Le shrinking rend les tests par propriétés plus rapides."
    reponse: faux
    explication: "Il simplifie le contre-exemple affiché."
    phrase: "Le shrinking simplifie le contre-exemple affiché."
  - affirmation: "Le shrinking cherche le plus petit cas qui échoue encore."
    reponse: vrai
    explication: "Comme un exemple minimal automatique."
    phrase: "Il cherche le plus petit cas qui échoue encore."
---

## Définition

Le **shrinking** est la **réduction** automatique d'un contre-exemple : quand une propriété échoue sur une liste de 200 nombres, l'outil la simplifie jusqu'au **plus petit cas qui échoue encore**, comme `[0, -1]`.

## Analogie

Chercher quelle pièce fait clignoter la lampe en retirant les objets un à un, jusqu'au seul coupable.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Reduire {
    // Idée du shrinking : retirer des éléments tant que la propriété échoue encore
    static List<Integer> minimal(List<Integer> echec, java.util.function.Predicate<List<Integer>> proprieteOk) {
        List<Integer> courant = new ArrayList<>(echec);
        for (int i = courant.size() - 1; i >= 0; i--) {
            List<Integer> essai = new ArrayList<>(courant);
            essai.remove(i);
            if (!proprieteOk.test(essai)) courant = essai;   // échoue encore : on garde la version plus petite
        }
        return courant;
    }
}
```

## Pièges courants

- Désactiver le shrinking : le contre-exemple affiché devient illisible.
- Croire qu'il accélère les tests : il les rend plus lisibles, pas plus rapides.

## À retenir

- Le shrinking simplifie le contre-exemple affiché.
- Il cherche le plus petit cas qui échoue encore.
