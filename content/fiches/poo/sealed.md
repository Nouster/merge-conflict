---
mot: SEALED
titre: sealed
niveau: 3
voir_aussi: [INHERITANCE, FINAL, LISKOV]
docs:
  - titre: Java Language Specification – Sealed Classes
    url: https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.1.1.2
defis:
  - affirmation: "Ajouter un `default` à un switch sur un type `sealed` est la meilleure pratique."
    reponse: faux
    explication: "On perd l'erreur de compilation quand un nouveau sous-type apparaît."
    phrase: "Ajouter un `default` au switch : on perd l'erreur de compilation quand un nouveau sous-type apparaît."
  - affirmation: "Une interface `sealed` liste ses sous-types autorisés avec `permits`."
    reponse: vrai
    explication: "La liste est fermée."
    phrase: "Liste fermée de sous-types (`permits`)."
---

## Définition

Une classe ou une interface **`sealed`** fixe **la liste fermée** de ses sous-types avec `permits`. Le compilateur connaît alors tous les cas possibles et vérifie qu'un `switch` n'en oublie aucun. Disponible depuis Java 17 ; le `switch` sur les types arrive avec Java 21.

## Analogie

Un menu à prix fixe : entrée, plat ou dessert, et rien d'autre ; le serveur sait qu'il a fait le tour.

## En Java

```java
sealed interface Forme permits Cercle, Carre {}
record Cercle(double r) implements Forme {}
record Carre(double cote) implements Forme {}

class Demo {
    // Java 21 : switch (f) { case Cercle c -> …; case Carre c -> …; } sans default,
    // le compilateur refuse le switch s'il manque un sous-type.
    static double aire(Forme f) {
        if (f instanceof Cercle c) return Math.PI * c.r() * c.r();
        if (f instanceof Carre c) return c.cote() * c.cote();
        throw new IllegalStateException("impossible : la liste est fermée");
    }
    public static void main(String[] args) {
        System.out.println(aire(new Carre(3)));   // 9.0
    }
}
```

## Pièges courants

- Ajouter un `default` au switch : on perd l'erreur de compilation quand un nouveau sous-type apparaît.
- Oublier que chaque sous-type doit être `final`, `sealed` ou `non-sealed`.

## À retenir

- Liste fermée de sous-types (`permits`).
- Le switch vérifie que tous les cas sont traités.
- Java 17, switch sur les types en Java 21.
