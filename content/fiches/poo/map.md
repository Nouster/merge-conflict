---
mot: MAP
titre: Map
niveau: 2
voir_aussi: [HASHMAP, TREEMAP, COLLECTION, HASHCODE]
docs:
  - titre: The Java Tutorials – L'interface Map
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/map.html
defis:
  - affirmation: "Une `Map` accepte deux fois la même clé avec des valeurs différentes."
    reponse: faux
    explication: "Une clé est unique : la seconde valeur remplace la première."
    phrase: "Oublier que `put` écrase silencieusement une ancienne valeur."
  - affirmation: "On peut avoir la même valeur sous plusieurs clés."
    reponse: vrai
    explication: "Seules les clés sont uniques."
    phrase: "`get` renvoie `null` si la clé est absente."
---

## Définition

Une **`Map`** associe une **clé** à une **valeur**. Chaque clé est **unique** et permet de retrouver sa valeur rapidement. Ce n'est pas une `Collection`.

## Analogie

Un dictionnaire : le mot (clé) mène à sa définition (valeur).

## En Java

```java
import java.util.HashMap;
import java.util.Map;

class Demo {
    void exemple() {
        Map<String, Integer> ages = new HashMap<>();
        ages.put("Ada", 36);
        ages.put("Ada", 37);                // remplace la valeur
        System.out.println(ages.get("Ada"));   // 37
    }
}
```

## Pièges courants

- Oublier que `put` écrase silencieusement une ancienne valeur.
- Utiliser comme clé un objet modifiable : sa position peut devenir introuvable.

## À retenir

- Paires clé-valeur, clés uniques.
- `get` renvoie `null` si la clé est absente.
