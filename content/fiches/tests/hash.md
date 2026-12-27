---
mot: HASH
titre: "Hachage et ordre d'itération"
niveau: 3
voir_aussi: [KEY, SEED, SALT, ORDER]
docs:
  - titre: "Javadoc – HashMap"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html
defis:
  - affirmation: "`LinkedHashMap` conserve l'ordre d'insertion."
    reponse: vrai
    explication: "Elle chaîne ses entrées."
    phrase: "`LinkedHashMap` garde l'ordre d'insertion."
  - affirmation: "Deux objets de même hash sont toujours égaux."
    reponse: faux
    explication: "Les collisions existent."
    phrase: "Croire que deux objets de même hash sont forcément égaux."
---

## Définition

Un hash est **une valeur calculée à partir d'une donnée pour la ranger ou la comparer vite**. Des collections comme `HashMap` ou `HashSet` ne garantissent pas leur ordre de parcours.

## Analogie

Un vestiaire où la place dépend du numéro calculé, pas de l'ordre d'arrivée.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.Set;
import org.junit.jupiter.api.Test;

class TagsTest {
    @Test
    void compareSansOrdre() {
        Set<String> tags = Set.of("a", "b", "c");
        assertEquals(Set.of("c", "a", "b"), tags); // l'ordre n'intervient pas
    }
}
```

## Pièges courants

- Comparer le texte produit par un `HashSet` : l'ordre n'est pas promis.
- Croire que deux objets de même hash sont forcément égaux.

## À retenir

- Deux objets égaux doivent avoir le même hash.
- `LinkedHashMap` garde l'ordre d'insertion.
