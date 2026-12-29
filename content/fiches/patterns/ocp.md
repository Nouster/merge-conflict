---
mot: OCP
titre: OCP (Open/Closed Principle)
niveau: 2
voir_aussi: []
docs:
- titre: Documentation OCP (Open/Closed Principle)
  url: https://en.wikipedia.org/wiki/Open%E2%80%93closed_principle
defis:
- affirmation: Avec une interface, on peut ajouter un type sans modifier le code qui l'utilise.
  reponse: vrai
  explication: Étendre par ajout plutôt que par retouche.
  phrase: Étendre par ajout plutôt que par retouche.
- affirmation: Ajouter une branche au switch à chaque type respecte le principe ouvert/fermé.
  reponse: faux
  explication: Prévoir une interface que chaque type implémente.
  phrase: 'Ajouter une branche au switch à chaque nouveau type : prévoir une interface que chaque type implémente.'
---

## Définition

Le principe ouvert/fermé veut qu'un code soit **ouvert à l'extension mais fermé à la modification**. On ajoute un cas par une nouvelle classe, sans risquer de casser ce qui marche.

## Analogie

Une multiprise accueille un nouvel appareil sans qu'on refasse l'installation électrique.

## En Java

```java
class Demo {
    interface Shape { double area(); } // point d'extension
    record Square(double side) implements Shape {
        public double area() { return side * side; }
    }
    static double sum(java.util.List<Shape> s) { return s.stream().mapToDouble(Shape::area).sum(); }
}
```

## Pièges courants

- Ajouter une branche au switch à chaque nouveau type : prévoir une interface que chaque type implémente.
- Tout abstraire à l'avance : ouvrir seulement les points qui varient réellement.

## À retenir

- Étendre par ajout plutôt que par retouche.
- Le polymorphisme est le moyen habituel.
