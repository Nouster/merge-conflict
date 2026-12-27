---
mot: CAST
titre: Cast (transtypage)
niveau: 2
voir_aussi: [POLYMORPHISME, INHERITANCE, GENERIQUE]
docs:
  - titre: Java Language Specification – Cast Expressions
    url: https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.16
defis:
  - affirmation: "Un cast sur un objet transforme l'objet en un autre type."
    reponse: faux
    explication: "Il ne change rien à l'objet, seulement le type vu par le compilateur."
    phrase: "Sur un objet, ne change rien à l'objet."
  - affirmation: "Caster vers le mauvais type provoque une `ClassCastException` à l'exécution."
    reponse: vrai
    explication: "D'où l'intérêt de tester avec `instanceof` d'abord."
    phrase: "Caster sans vérifier le type : `ClassCastException` à l'exécution."
---

## Définition

Un **cast** convertit explicitement une valeur vers un autre type : `(int) 3.7` vaut 3, `(Chat) animal` traite un `Animal` comme un `Chat`. Sur un objet, il **ne change pas l'objet** : il échoue à l'exécution si l'objet n'est pas du bon type.

## Analogie

Présenter une personne comme « médecin » : ça ne la transforme pas, et si elle ne l'est pas, on s'en rend compte au premier patient.

## En Java

```java
abstract class Animal {}
class Chat extends Animal { String ronronner() { return "rrr"; } }
class Chien extends Animal {}

class Demo {
    public static void main(String[] args) {
        int entier = (int) 3.7;                 // 3 : la partie décimale est perdue
        Animal a = new Chat();
        if (a instanceof Chat c) {              // vérifier avant de convertir
            System.out.println(entier + " " + c.ronronner());
        }
        // (Chien) a  → ClassCastException à l'exécution
    }
}
```

## Pièges courants

- Caster sans vérifier le type : `ClassCastException` à l'exécution.
- Multiplier les casts : c'est souvent le signe qu'il manque du polymorphisme.

## À retenir

- Conversion explicite de type.
- Sur un objet, ne change rien à l'objet.
- `instanceof` d'abord.
