---
mot: RECORD
titre: record
niveau: 3
voir_aussi: [IMMUABLE, FINAL, DELEGATION]
docs:
  - titre: Tutoriel Java (Oracle) – Record Classes
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/records.html
defis:
  - affirmation: "Un `record` génère `equals`, `hashCode` et `toString`."
    reponse: vrai
    explication: "Pas besoin de les écrire."
    phrase: "equals, hashCode et toString générés."
  - affirmation: "Un `record` convient bien à une entité JPA."
    reponse: faux
    explication: "JPA a besoin d'un constructeur vide et de setters."
    phrase: "L'utiliser pour une entité JPA, qui a besoin d'un constructeur vide et de setters."
---

## Définition

Un **`record`** déclare en une ligne une **classe de données immuable** : Java génère le constructeur, les accesseurs, `equals`, `hashCode` et `toString`. Disponible depuis Java 16.

## Analogie

Une fiche cartonnée pré-imprimée : les cases sont fixes, une fois remplie on ne la rature pas, on en remplit une nouvelle.

## En Java

```java
record Point(int x, int y) {
    Point {                                         // constructeur compact : validation
        if (x < 0 || y < 0) throw new IllegalArgumentException("négatif");
    }
    Point deplacer(int dx) { return new Point(x + dx, y); } // nouveau point, pas de setter
}

class Demo {
    public static void main(String[] args) {
        Point p = new Point(1, 2);
        System.out.println(p + " " + p.equals(new Point(1, 2)));   // Point[x=1, y=2] true
    }
}
```

## Pièges courants

- Y mettre une liste modifiable : la référence est final, pas le contenu de la liste.
- L'utiliser pour une entité JPA, qui a besoin d'un constructeur vide et de setters.

## À retenir

- Classe de données immuable en une ligne.
- equals, hashCode et toString générés.
- Pour modifier : créer un nouveau record.
