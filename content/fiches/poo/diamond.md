---
mot: DIAMOND
titre: "Opérateur diamant"
niveau: 3
voir_aussi: [INHERITANCE, INTERFACE, MIXIN]
docs:
  - titre: "The Java Tutorials – Generic Types"
    url: https://docs.oracle.com/javase/tutorial/java/generics/types.html
defis:
  - affirmation: "`new ArrayList<>()` crée une liste sans type."
    reponse: faux
    explication: "Le compilateur déduit le type depuis la variable."
    phrase: "Oublier les chevrons : `new ArrayList()` crée un type brut, sans vérification."
  - affirmation: "Avec `<>`, on n'écrit les types génériques qu'une fois."
    reponse: vrai
    explication: "Le compilateur les recopie à droite."
    phrase: "`<>` évite de répéter les types."
---

## Définition

L'**opérateur diamant** `<>` demande au compilateur de **déduire les types génériques** à la construction. À ne pas confondre avec le **problème du diamant** : deux parents qui offrent la même méthode.

## Analogie

« La même chose » au restaurant : inutile de répéter toute la commande.

## En Java

```java
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

class Demo {
    List<String> noms = new ArrayList<>();            // String est déduit
    Map<String, List<Integer>> notes = new HashMap<>();
}
```

## Pièges courants

- Oublier les chevrons : `new ArrayList()` crée un type brut, sans vérification.
- Écrire `var noms = new ArrayList<>()` : sans type à gauche, Java déduit `Object`.

## À retenir

- `<>` évite de répéter les types.
- Le type vient de la variable à gauche.
