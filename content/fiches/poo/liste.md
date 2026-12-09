---
mot: "LISTE"
titre: "Liste"
niveau: 1
voir_aussi: ["TABLEAU", "ARRAYLIST", "INDEX"]
docs:
  - titre: The Java Tutorials – L'interface List
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "Une liste n'accepte pas deux fois la même valeur."
    reponse: faux
    explication: "Elle accepte les doublons, contrairement à un ensemble."
    phrase: "Croire qu'une liste refuse les doublons : c'est le rôle d'un ensemble (`Set`)."
  - affirmation: "`List` est une interface, que `ArrayList` implémente."
    reponse: vrai
    explication: "On déclare le plus souvent le type `List`."
    phrase: "`List` est une interface, `ArrayList` son implémentation."
---

## Définition

Une **liste** est une **collection ordonnée** : chaque élément a une position, et les **doublons sont permis**. En Java, `List` est une **interface**, et `ArrayList` en est l'implémentation la plus courante.

## Analogie

Une file de courses sur un papier : les articles sont dans l'ordre, et on peut écrire deux fois « pain ».

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Demo {
    void exemple() {
        List<String> noms = new ArrayList<>();
        noms.add("Ada");
        noms.add("Alan");
        noms.add("Ada");    // un doublon est accepté
    }
}
```

## Pièges courants

- Croire qu'une liste refuse les doublons : c'est le rôle d'un ensemble (`Set`).
- Écrire `new List<>()` : `List` est une interface, on instancie `ArrayList`.

## À retenir

- Ordonnée, avec doublons.
- `List` est une interface, `ArrayList` son implémentation.
