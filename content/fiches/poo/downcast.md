---
mot: DOWNCAST
titre: Downcast
niveau: 2
voir_aussi: [UPCAST, CAST, INSTANCEOF, SOUSCLASSE]
docs:
  - titre: The Java Tutorials – Polymorphisme
    url: https://docs.oracle.com/javase/tutorial/java/IandI/polymorphism.html
defis:
  - affirmation: "Un downcast est toujours accepté à l'exécution s'il compile."
    reponse: faux
    explication: "Il lève une `ClassCastException` si l'objet n'est pas du type annoncé."
    phrase: "Caster sans tester avec `instanceof` : le programme plante avec une `ClassCastException`."
  - affirmation: "Il faut un cast explicite pour faire un downcast."
    reponse: vrai
    explication: "Le compilateur ne peut pas garantir que le type réel convienne."
    phrase: "On le protège avec `instanceof`."
---

## Définition

Un **downcast** consiste à **revenir d'un type général vers un type plus précis** (`Chat c = (Chat) a;`). Il est **explicite** et **risqué** : si le type réel ne correspond pas, l'exécution échoue.

## Analogie

Dire « cet animal est un chat » : on peut se tromper si c'était un chien.

## En Java

```java
class Animal { }
class Chat extends Animal { void ronronner() { } }
class Chien extends Animal { }

class Demo {
    void exemple() {
        Animal a = new Chien();
        if (a instanceof Chat) {            // garde-fou
            Chat c = (Chat) a;
            c.ronronner();
        }
        // Chat c2 = (Chat) a;              // ClassCastException à l'exécution
    }
}
```

## Pièges courants

- Caster sans tester avec `instanceof` : le programme plante avec une `ClassCastException`.
- Utiliser le downcast à la place d'une méthode redéfinie : c'est le signe d'une conception à revoir.

## À retenir

- Toujours explicite, parfois fatal.
- On le protège avec `instanceof`.
