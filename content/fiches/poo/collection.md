---
mot: COLLECTION
titre: Collection
niveau: 2
voir_aussi: [LISTE, SET, MAP, ITERATOR]
docs:
  - titre: The Java Tutorials – Collections
    url: https://docs.oracle.com/javase/tutorial/collections/index.html
defis:
  - affirmation: "`Map` est une sous-interface de `Collection`."
    reponse: faux
    explication: "`Map` est à part : elle stocke des paires clé-valeur, pas des éléments seuls."
    phrase: "Confondre `Collection` (interface) et `Collections` (classe d'outils avec `sort`, `reverse`…)."
  - affirmation: "`List` et `Set` sont deux sortes de `Collection`."
    reponse: vrai
    explication: "Elles partagent `add`, `remove`, `size`, `contains`."
    phrase: "Interface racine de `List` et `Set`."
---

## Définition

**`Collection`** est l'**interface racine** des structures qui contiennent un groupe d'éléments : `List`, `Set`, `Queue`. Elle définit les opérations communes : ajouter, retirer, tester la présence, parcourir.

## Analogie

Un sac de courses : on y met des choses, on peut compter, vérifier et sortir ; la forme du sac varie.

## En Java

```java
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashSet;

class Demo {
    void exemple() {
        Collection<String> a = new ArrayList<>();   // ordre conservé, doublons admis
        Collection<String> b = new HashSet<>();     // pas de doublon
        a.add("x"); a.add("x");
        b.add("x"); b.add("x");
        System.out.println(a.size() + " " + b.size());   // 2 1
    }
}
```

## Pièges courants

- Confondre `Collection` (interface) et `Collections` (classe d'outils avec `sort`, `reverse`…).
- Choisir une implémentation sans réfléchir à l'usage : l'ordre et les doublons changent tout.

## À retenir

- Interface racine de `List` et `Set`.
- `Map` n'en fait pas partie.
