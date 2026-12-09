---
mot: LINKEDLIST
titre: LinkedList
niveau: 2
voir_aussi: [LISTE, ARRAYLIST, COLLECTION, INDEX]
docs:
  - titre: The Java Tutorials – Implémentations de List
    url: https://docs.oracle.com/javase/tutorial/collections/implementations/list.html
defis:
  - affirmation: "Lire l'élément d'indice 500 d'une `LinkedList` est aussi rapide que dans une `ArrayList`."
    reponse: faux
    explication: "Il faut parcourir les maillons un à un : l'accès par indice est lent."
    phrase: "La choisir par défaut : dans la plupart des cas, `ArrayList` est plus rapide."
  - affirmation: "Insérer au début d'une `LinkedList` est rapide."
    reponse: vrai
    explication: "On change seulement des liens, sans décaler les éléments."
    phrase: "`ArrayList` reste le choix courant."
---

## Définition

Une **`LinkedList`** est une liste faite de **maillons chaînés** : chacun connaît le suivant (et le précédent). **Insérer ou retirer aux extrémités** est rapide ; **lire par indice** est lent.

## Analogie

Une chasse au trésor : chaque indice mène au suivant, impossible de sauter à l'étape 50.

## En Java

```java
import java.util.LinkedList;

class Demo {
    void exemple() {
        LinkedList<String> file = new LinkedList<>();
        file.addLast("B");
        file.addFirst("A");        // rapide : on ne décale rien
        System.out.println(file);  // [A, B]
    }
}
```

## Pièges courants

- La choisir par défaut : dans la plupart des cas, `ArrayList` est plus rapide.
- Appeler `get(i)` dans une boucle : le coût devient quadratique.

## À retenir

- Rapide aux extrémités, lent par indice.
- `ArrayList` reste le choix courant.
