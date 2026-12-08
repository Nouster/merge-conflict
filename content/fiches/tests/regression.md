---
mot: REGRESSION
titre: Régression
niveau: 2
voir_aussi: [COUVERTURE, TDD, PARAMETRE]
docs:
  - titre: Wikipédia – Test de régression
    url: https://fr.wikipedia.org/wiki/Test_de_r%C3%A9gression
defis:
  - affirmation: "Ne lancer que les tests du code modifié suffit à attraper les régressions."
    reponse: faux
    explication: "Elles apparaissent souvent ailleurs."
    phrase: "Ne lancer que les tests liés au code modifié : les régressions apparaissent souvent ailleurs."
  - affirmation: "Chaque bug corrigé laisse un test derrière lui."
    reponse: vrai
    explication: "Pour empêcher son retour."
    phrase: "Chaque bug corrigé laisse un test derrière lui."
---

## Définition

Une **régression** est une fonctionnalité qui marchait et qui ne marche plus après une modification. Les **tests de non-régression** sont tous les tests automatisés existants, relancés à chaque changement : c'est la raison principale de les automatiser.

## Analogie

Repeindre une porte et se rendre compte qu'elle ne ferme plus : on n'a pas touché à la serrure, mais la peinture a changé l'épaisseur.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class Formatage {
    static String prix(int centimes) {
        return String.format("%d,%02d €", centimes / 100, centimes % 100);
    }
}

class FormatageTest {
    @Test
    @DisplayName("ticket #128 : 1005 centimes affichés « 10,5 € » au lieu de « 10,05 € »")
    void nonRegressionTicket128() {
        assertEquals("10,05 €", Formatage.prix(1005));
    }
}
```

## Pièges courants

- Ne lancer que les tests liés au code modifié : les régressions apparaissent souvent ailleurs.
- Supprimer un test qui échoue après une modification sans comprendre ce qu'il protégeait.
- Corriger un bug sans ajouter le test qui empêche son retour.

## À retenir

- Chaque bug corrigé laisse un test derrière lui.
- Toute la suite est relancée à chaque modification (CI).
- Un test rouge après un changement = une régression, jusqu'à preuve du contraire.
