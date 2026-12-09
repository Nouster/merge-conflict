---
mot: "ARRAYLIST"
titre: "ArrayList"
niveau: 1
voir_aussi: ["LISTE", "TABLEAU", "INDEX"]
docs:
  - titre: API Java – ArrayList
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html
defis:
  - affirmation: "Une ArrayList a une taille fixée à la création."
    reponse: faux
    explication: "Elle s'agrandit toute seule quand on ajoute des éléments."
    phrase: "Croire que sa taille est fixée : elle s'agrandit seule."
  - affirmation: "On peut y mettre des `int` directement."
    reponse: vrai
    explication: "Non : il faut le type objet `Integer`, Java convertit automatiquement."
    phrase: "Écrire `ArrayList<int>` : un type primitif n'est pas accepté, il faut `Integer`."
---

## Définition

Une **ArrayList** est une **liste qui s'agrandit toute seule**. Elle range ses éléments dans un tableau interne, qu'elle remplace par un plus grand quand il est plein.

## Analogie

Un classeur à anneaux : on ajoute des feuilles tant qu'on veut, il suffit de l'ouvrir plus grand.

## En Java

```java
import java.util.ArrayList;

class Demo {
    void exemple() {
        ArrayList<Integer> notes = new ArrayList<>();
        notes.add(15);
        notes.add(12);
        int premiere = notes.get(0);   // 15
    }
}
```

## Pièges courants

- Croire que sa taille est fixée : elle s'agrandit seule.
- Écrire `ArrayList<int>` : un type primitif n'est pas accepté, il faut `Integer`.

## À retenir

- Une liste qui grandit seule.
- `ArrayList<Integer>`, pas `ArrayList<int>`.
