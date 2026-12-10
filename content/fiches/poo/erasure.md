---
mot: ERASURE
titre: Effacement de type
niveau: 3
voir_aussi: [GENERIQUE, WILDCARD, BORNE, OBJECT]
docs:
  - titre: The Java Tutorials – Effacement de type
    url: https://docs.oracle.com/javase/tutorial/java/generics/erasure.html
defis:
  - affirmation: "On peut écrire `new T[10]` dans une classe générique."
    reponse: faux
    explication: "Le type `T` n'existe plus à l'exécution : la création est interdite."
    phrase: "Tester `instanceof List<String>` : impossible, le type n'existe plus à l'exécution."
  - affirmation: "À l'exécution, `List<String>` et `List<Integer>` sont la même classe."
    reponse: vrai
    explication: "Le compilateur a effacé les paramètres de type."
    phrase: "Pas de `new T()`, pas de `new T[]`."
---

## Définition

L'**effacement de type** est le fait que le compilateur Java **supprime les paramètres de type** après vérification : à l'exécution, `List<String>` n'est plus qu'une `List` d'`Object`. Cela préserve la compatibilité avec l'ancien code.

## Analogie

Un papier calque : il sert à dessiner, puis on le retire et il ne reste que le trait.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Demo {
    void exemple() {
        List<String> a = new ArrayList<>();
        List<Integer> b = new ArrayList<>();
        System.out.println(a.getClass() == b.getClass());   // true
        // if (a instanceof List<String>) { }               // refusé : le type est effacé
    }
}
```

## Pièges courants

- Tester `instanceof List<String>` : impossible, le type n'existe plus à l'exécution.
- Surcharger deux méthodes qui ne diffèrent que par leur paramètre de type : même signature après effacement.

## À retenir

- Les types génériques n'existent qu'à la compilation.
- Pas de `new T()`, pas de `new T[]`.
