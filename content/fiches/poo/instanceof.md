---
mot: INSTANCEOF
titre: instanceof
niveau: 2
voir_aussi: [CAST, DOWNCAST, POLYMORPHISME, CLASSE]
docs:
  - titre: The Java Tutorials – Opérateurs de comparaison de types
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op2.html
defis:
  - affirmation: "`x instanceof Animal` est vrai si `x` vaut `null`."
    reponse: faux
    explication: "Il est toujours faux pour `null` : on peut donc tester avant d'utiliser."
    phrase: "Multiplier les `instanceof` pour choisir un comportement : le polymorphisme (une méthode redéfinie) est presque toujours plus propre."
  - affirmation: "`instanceof` teste le type réel de l'objet, pas le type de la variable."
    reponse: vrai
    explication: "Une variable `Animal` peut contenir un `Chat` : le test répond pour le `Chat`."
    phrase: "Il teste le type réel à l'exécution."
---

## Définition

L'opérateur **`instanceof`** teste si un objet est **d'un type donné** (ou d'un sous-type) au moment de l'exécution. On l'utilise souvent avant un **cast** vers un sous-type.

## Analogie

Demander à une personne en blouse : « Êtes-vous médecin ? » avant de lui confier un patient.

## En Java

```java
class Animal { }
class Chat extends Animal {
    void ronronner() { System.out.println("Rrr"); }
}

class Demo {
    void exemple(Animal a) {
        if (a instanceof Chat c) {   // test puis variable déjà castée (Java 16+)
            c.ronronner();
        }
    }
}
```

## Pièges courants

- Multiplier les `instanceof` pour choisir un comportement : le polymorphisme (une méthode redéfinie) est presque toujours plus propre.
- Oublier que `null instanceof X` est faux : utile, mais ne remplace pas un contrôle explicite.

## À retenir

- Il teste le type réel à l'exécution.
- Depuis Java 16, il peut déclarer la variable castée.
