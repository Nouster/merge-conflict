---
mot: "OPEN"
titre: "Ouvert à l'extension"
niveau: 1
voir_aussi: ["RULE", "YAGNI", "CONCERN"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Ajouter une classe qui implémente une interface est une extension."
    reponse: vrai
    explication: "Le code existant ne change pas."
    phrase: "On étend en ajoutant du code, pas en le modifiant."
  - affirmation: "Il faut prévoir une interface pour tout dès le départ."
    reponse: faux
    explication: "On n'abstrait que ce qui varie vraiment."
    phrase: "Croire qu'il faut tout prévoir d'avance avec des interfaces partout."
---

## Définition

**Ouvert à l'extension** : on doit pouvoir **ajouter un comportement** sans retoucher le code existant. C'est la moitié du principe ouvert/fermé.

## Analogie

Une multiprise : on branche un nouvel appareil sans refaire le câblage.

## En Java

```java
interface Shape { double area(); }
record Square(double side) implements Shape {
    public double area() { return side * side; }   // nouvelle forme, rien à modifier
}
```

## Pièges courants

- Croire qu'il faut tout prévoir d'avance avec des interfaces partout.
- Ajouter un `case` dans un `switch` à chaque nouveauté.

## À retenir

- On étend en ajoutant du code, pas en le modifiant.
- Le polymorphisme est le moyen habituel.
