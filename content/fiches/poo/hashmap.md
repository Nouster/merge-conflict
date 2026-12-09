---
mot: HASHMAP
titre: HashMap
niveau: 2
voir_aussi: [MAP, TREEMAP, HASHCODE, EQUALS]
docs:
  - titre: The Java Tutorials – Implémentations de Map
    url: https://docs.oracle.com/javase/tutorial/collections/implementations/map.html
defis:
  - affirmation: "Une `HashMap` trie ses clés."
    reponse: faux
    explication: "Aucun ordre garanti : c'est `TreeMap` qui trie."
    phrase: "Utiliser des clés sans `equals` ni `hashCode` cohérents : la recherche échoue."
  - affirmation: "Une `HashMap` accepte une clé `null`."
    reponse: vrai
    explication: "Une seule clé `null` est autorisée."
    phrase: "Accès rapide, pas d'ordre garanti."
---

## Définition

Une **`HashMap`** est une `Map` qui range ses entrées avec le **`hashCode`** de la clé : accès **très rapide**, en moyenne constant. Elle **n'a pas d'ordre garanti**.

## Analogie

Un meuble à tiroirs numérotés : on calcule le tiroir à partir de la clé, sans tout fouiller.

## En Java

```java
import java.util.HashMap;
import java.util.Map;

class Demo {
    void exemple() {
        Map<String, String> capitales = new HashMap<>();
        capitales.put("France", "Paris");
        capitales.put("Japon", "Tokyo");
        System.out.println(capitales.get("Japon"));   // Tokyo, sans parcourir
    }
}
```

## Pièges courants

- Utiliser des clés sans `equals` ni `hashCode` cohérents : la recherche échoue.
- Parcourir en comptant sur un ordre : il peut changer.

## À retenir

- Accès rapide, pas d'ordre garanti.
- Clés : `equals` et `hashCode` obligatoires.
