---
mot: PROPERTY
titre: Test property-based
niveau: 3
voir_aussi: [PARAMETRE, FUZZING, ASSERTJ]
docs:
  - titre: jqwik – Property-Based Testing in Java
    url: https://jqwik.net/docs/current/user-guide.html
defis:
  - affirmation: "Un test de propriétés sans graine rend un échec impossible à rejouer."
    reponse: vrai
    explication: "Le hasard doit être reproductible."
    phrase: "Un hasard sans graine : un échec impossible à rejouer."
  - affirmation: "Les tests de propriétés remplacent les tests par exemples."
    reponse: faux
    explication: "Ils les complètent."
    phrase: "Complète les tests par exemples, ne les remplace pas."
---

## Définition

Un test **property-based** vérifie une **règle toujours vraie** (une propriété) sur des centaines d'entrées générées au hasard, au lieu de quelques exemples choisis à la main. Quand il trouve un contre-exemple, l'outil le réduit au cas le plus simple.

## Analogie

Vérifier qu'une balance est juste : au lieu de peser trois objets connus, on pèse mille paquets au hasard et on vérifie que deux paquets ensemble pèsent toujours la somme des deux.

## En Java

```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Random;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class TriTest {
    @Test
    void trier_deux_fois_ne_change_rien() {
        Random hasard = new Random(42);
        for (int essai = 0; essai < 500; essai++) {
            List<Integer> liste = new ArrayList<>();
            for (int i = 0; i < hasard.nextInt(20); i++) liste.add(hasard.nextInt(100));
            List<Integer> une = new ArrayList<>(liste);
            Collections.sort(une);
            List<Integer> deux = new ArrayList<>(une);
            Collections.sort(deux);
            assertEquals(une, deux); // propriété : le tri est idempotent
        }
    }
}
```

## Pièges courants

- Réécrire le code testé dans le test : la propriété doit être plus simple que l'implémentation.
- Un hasard sans graine : un échec impossible à rejouer.

## À retenir

- Une règle vérifiée sur beaucoup d'entrées au hasard.
- Complète les tests par exemples, ne les remplace pas.
