---
mot: SETS
titre: Ensembles (Set)
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Ensembles (Set)
  url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Set.html
defis:
- affirmation: Ajouter un élément déjà présent dans un Set ne change pas sa taille.
  reponse: vrai
  explication: Un doublon est refusé à l'ajout.
  phrase: Un doublon est refusé à l'ajout.
- affirmation: Un HashSet garantit que les éléments sortent dans leur ordre d'ajout.
  reponse: faux
  explication: Utiliser LinkedHashSet ou TreeSet.
  phrase: 'Compter sur l''ordre d''un HashSet : utiliser LinkedHashSet ou TreeSet.'
---

## Définition

Collections qui **ne contiennent jamais deux éléments égaux**. Elles conviennent quand seule compte la présence d'une valeur.

## Analogie

La liste des invités : inscrire deux fois la même personne ne lui donne pas deux places.

## En Java

```java
import java.util.*;
class Demo {
    void tester() {
        Set<String> tags = new HashSet<>();
        tags.add("java");
        tags.add("java"); // ignoré : déjà présent
    }
}
```

## Pièges courants

- Compter sur l'ordre d'un HashSet : utiliser LinkedHashSet ou TreeSet.
- Redéfinir equals sans hashCode : les deux doivent rester cohérents.

## À retenir

- Un doublon est refusé à l'ajout.
- equals et hashCode vont ensemble.
