---
mot: AUTOBOXING
titre: Autoboxing
niveau: 2
voir_aussi: [PRIMITIF, REFERENCE, INT, "NULL"]
docs:
  - titre: The Java Tutorials – Autoboxing et unboxing
    url: https://docs.oracle.com/javase/tutorial/java/data/autoboxing.html
defis:
  - affirmation: "L'autoboxing est une conversion qui ne peut jamais échouer."
    reponse: faux
    explication: "Dépaqueter un `Integer` valant `null` lève une `NullPointerException`."
    phrase: "Comparer deux `Integer` avec `==` : c'est la référence qui est comparée, utiliser `equals`."
  - affirmation: "`List<Integer> l = ...; l.add(5);` utilise l'autoboxing."
    reponse: vrai
    explication: "Le `int` 5 est converti en `Integer` automatiquement."
    phrase: "Primitif vers objet, et inversement, sans écrire de code."
---

## Définition

L'**autoboxing** est la conversion **automatique** d'un type **primitif** (`int`) vers son **objet** équivalent (`Integer`). L'opération inverse s'appelle l'**unboxing**. Il permet de mettre des primitifs dans des collections.

## Analogie

Mettre un objet dans une boîte sur mesure : le contenu est le même, l'emballage est automatique.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Demo {
    void exemple() {
        List<Integer> nombres = new ArrayList<>();
        nombres.add(5);                   // boxing : int -> Integer
        int n = nombres.get(0);           // unboxing : Integer -> int
        Integer vide = null;
        // int x = vide;                  // NullPointerException
    }
}
```

## Pièges courants

- Comparer deux `Integer` avec `==` : c'est la référence qui est comparée, utiliser `equals`.
- Faire des conversions dans une grosse boucle : beaucoup d'objets créés pour rien.

## À retenir

- Primitif vers objet, et inversement, sans écrire de code.
- Attention à `null` et à `==`.
