---
mot: TREEMAP
titre: TreeMap
niveau: 2
voir_aussi: [MAP, HASHMAP, COMPARABLE, COMPARATOR]
docs:
  - titre: The Java Tutorials – Implémentations de Map
    url: https://docs.oracle.com/javase/tutorial/collections/implementations/map.html
defis:
  - affirmation: "Une `TreeMap` conserve l'ordre dans lequel on a inséré les clés."
    reponse: faux
    explication: "Elle les trie selon leur ordre naturel ou un `Comparator`."
    phrase: "Utiliser des clés sans ordre défini : erreur à l'exécution."
  - affirmation: "Les clés d'une `TreeMap` doivent être comparables entre elles."
    reponse: vrai
    explication: "Sinon l'insertion lève une `ClassCastException`."
    phrase: "Pour parcourir dans l'ordre."
---

## Définition

Une **`TreeMap`** est une `Map` dont les clés sont **toujours triées** (ordre naturel ou `Comparator`). Elle est un peu plus lente qu'une `HashMap`, mais permet de parcourir **dans l'ordre**.

## Analogie

Un annuaire alphabétique : chaque nouveau nom va à sa place.

## En Java

```java
import java.util.Map;
import java.util.TreeMap;

class Demo {
    void exemple() {
        Map<String, Integer> notes = new TreeMap<>();
        notes.put("Zoé", 12);
        notes.put("Ada", 18);
        System.out.println(notes);   // {Ada=18, Zoé=12} : trié par clé
    }
}
```

## Pièges courants

- Utiliser des clés sans ordre défini : erreur à l'exécution.
- La choisir quand l'ordre est inutile : `HashMap` est plus rapide.

## À retenir

- Clés triées en permanence.
- Pour parcourir dans l'ordre.
