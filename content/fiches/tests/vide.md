---
mot: VIDE
titre: Collection vide
niveau: 2
voir_aussi: [BORD, LIMITE, ENTREE]
docs:
  - titre: Documentation Java – Collections.emptyList
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Collections.html#emptyList()
defis:
  - affirmation: "La liste vide est un cas trop rare pour être testé."
    reponse: faux
    explication: "C'est un des cas de bord les plus fréquents."
    phrase: "La liste vide est un des cas de bord les plus fréquents."
  - affirmation: "Une moyenne sur une liste vide divise par zéro."
    reponse: vrai
    explication: "Un bug très courant."
    phrase: "Une moyenne sur une liste vide divise par zéro."
---

## Définition

Une collection **vide** (liste, chaîne, tableau) est un **cas de bord** classique : premier client sans commande, recherche sans résultat. Beaucoup de calculs cassent dessus, comme une moyenne qui divise par zéro.

## Analogie

Un frigo vide : la recette « prendre le premier œuf » ne marche plus.

## En Java

```java
import java.util.List;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class MoyenneTest {
    static double moyenne(List<Integer> notes) {
        return notes.isEmpty() ? 0 : notes.stream().mapToInt(i -> i).average().orElse(0);
    }

    @Test
    void listeVide() { assertEquals(0, moyenne(List.of()), 0.001); }   // cas de bord
}
```

## Pièges courants

- Oublier de tester la liste vide.
- Renvoyer `null` au lieu d'une liste vide : chaque appelant doit le vérifier.

## À retenir

- La liste vide est un des cas de bord les plus fréquents.
- Une moyenne sur une liste vide divise par zéro.
