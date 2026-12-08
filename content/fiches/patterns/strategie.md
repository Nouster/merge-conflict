---
mot: STRATEGIE
titre: Stratégie
niveau: 1
voir_aussi: [FABRIQUE, ETAT, OBSERVATEUR]
docs:
  - titre: Refactoring.Guru – Stratégie
    url: https://refactoring.guru/fr/design-patterns/strategy
defis:
  - affirmation: "Une stratégie demande toujours une hiérarchie de classes."
    reponse: faux
    explication: "En Java moderne, souvent une lambda suffit."
    phrase: "En Java moderne : souvent une lambda."
  - affirmation: "Un `switch` sur le type d'algorithme est ce que la Stratégie remplace."
    reponse: vrai
    explication: "On passe la stratégie au lieu de tester."
    phrase: "Garder un `switch` sur le type d'algorithme au lieu de passer la stratégie."
---

## Définition

La **Stratégie** rend un algorithme **interchangeable** : on le place derrière une interface, et l'objet qui l'utilise reçoit l'implémentation voulue. Depuis Java 8, une stratégie est souvent une simple lambda. Un `Comparator` passé à `list.sort(...)` est une stratégie de tri.

## Analogie

Choisir son itinéraire dans une appli de navigation : le plus rapide, le plus court ou sans péage. La destination ne change pas, seule la façon d'y aller.

## En Java

```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

interface CalculLivraison {
    double frais(double poidsKg);
}

class Commande {
    private final CalculLivraison livraison;

    Commande(CalculLivraison livraison) {
        this.livraison = livraison;
    }

    double fraisDePort(double poids) {
        return livraison.frais(poids);
    }
}

class Demo {
    static void lancer() {
        Commande standard = new Commande(p -> 4.99);
        Commande express = new Commande(p -> 9.99 + p * 0.5);
        System.out.println(standard.fraisDePort(2) + " / " + express.fraisDePort(2));

        List<String> noms = new ArrayList<>(List.of("Zoé", "Al", "Benoît"));
        noms.sort(Comparator.comparing(String::length)); // stratégie de tri
    }
}
```

## Pièges courants

- Garder un `switch` sur le type d'algorithme au lieu de passer la stratégie.
- Créer une hiérarchie de classes là où une lambda suffit.
- Laisser la stratégie modifier l'état de l'objet qui l'utilise.

## À retenir

- Un algorithme derrière une interface.
- Changeable sans modifier l'appelant.
- En Java moderne : souvent une lambda.
