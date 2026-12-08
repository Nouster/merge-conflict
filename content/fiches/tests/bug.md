---
mot: BUG
titre: Bug
niveau: 1
voir_aussi: [DEBUG, REGRESSION, ECHEC, UNITAIRE]
docs:
  - titre: Wikipédia – Bug (informatique)
    url: https://fr.wikipedia.org/wiki/Bug_(informatique)
defis:
  - affirmation: "On commence par reproduire un bug avec un test rouge."
    reponse: vrai
    explication: "Puis on corrige."
    phrase: "Reproduire le bug par un test rouge, puis corriger."
  - affirmation: "Un programme sans bug connu n'a pas de bug."
    reponse: faux
    explication: "Il n'a simplement pas de bug connu."
    phrase: "Croire qu'un programme sans bug connu n'a pas de bug."
---

## Définition

Un **bug** est un défaut dans un programme : il produit un résultat faux, plante ou se comporte autrement que prévu. Un bon réflexe : avant de corriger un bug, écrire un test qui le **reproduit** (il est rouge), puis corriger le code jusqu'à ce que le test passe.

## Analogie

Une faute de frappe dans une recette : « 200 g de sel » au lieu de « 2 g ». La recette se lit très bien, mais le résultat est immangeable.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class Moyenne {
    // Bug corrigé : l'ancienne version divisait des int et tronquait le résultat
    static double de(int a, int b) {
        return (a + b) / 2.0; // et non (a + b) / 2
    }
}

class MoyenneTest {
    @Test
    void reproduitLeBugDeLArrondi() {
        // Ce test était rouge avec l'ancienne version (il obtenait 2.0)
        assertEquals(2.5, Moyenne.de(2, 3), 1e-9);
    }
}
```

## Pièges courants

- Corriger sans écrire de test : le bug peut revenir sans que personne ne le voie.
- Corriger le symptôme (un cas particulier) plutôt que la cause.
- Croire qu'un programme sans bug connu n'a pas de bug.

## À retenir

- Reproduire le bug par un test rouge, puis corriger.
- Le test reste ensuite comme protection contre la régression.
- Chercher la cause, pas seulement le symptôme.
