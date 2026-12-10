---
mot: COPIE
titre: Copie d'objet
niveau: 2
voir_aussi: [PROTOTYPE, SUPERFICIELLE, PROFONDE, MEMENTO]
docs:
  - titre: Refactoring.Guru – Prototype
    url: https://refactoring.guru/fr/design-patterns/prototype
defis:
  - affirmation: "Écrire `b = a` crée une copie de l'objet."
    reponse: faux
    explication: "Les deux variables désignent le même objet."
    phrase: "`b = a` ne copie pas l'objet."
  - affirmation: "Le Prototype crée un objet neuf en copiant un modèle."
    reponse: vrai
    explication: "Au lieu de tout reconstruire."
    phrase: "Le Prototype crée un objet neuf en copiant un modèle."
---

## Définition

Une **copie** est un **nouvel objet** qui reprend l'état d'un autre. Le **Prototype** crée ainsi des objets à partir d'un modèle ; le **Memento** garde une copie de l'état pour y revenir. Une copie peut être superficielle ou profonde.

## Analogie

Un moule à gâteau photocopié : chaque copie donne un gâteau neuf, sans repartir de zéro.

## En Java

```java
record Point(int x, int y) {}

class Forme {
    final String couleur;
    final Point origine;
    Forme(String couleur, Point origine) { this.couleur = couleur; this.origine = origine; }

    Forme copie() { return new Forme(couleur, origine); }   // un nouvel objet, même état
}

class Demo {
    static void exemple() {
        Forme a = new Forme("rouge", new Point(0, 0));
        Forme b = a;            // pas une copie : même objet
        Forme c = a.copie();    // une vraie copie
    }
}
```

## Pièges courants

- Croire que `b = a` copie l'objet : les deux variables désignent le même.
- Oublier de copier aussi les objets contenus quand ils sont modifiables.

## À retenir

- `b = a` ne copie pas l'objet.
- Le Prototype crée un objet neuf en copiant un modèle.
