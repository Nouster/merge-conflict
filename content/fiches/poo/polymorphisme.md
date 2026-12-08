---
mot: POLYMORPHISME
titre: Polymorphisme
niveau: 2
voir_aussi: [REDEFINITION, INTERFACE, ABSTRAITE, SURCHARGE]
docs:
  - titre: The Java Tutorials – Polymorphism
    url: https://docs.oracle.com/javase/tutorial/java/IandI/polymorphism.html
  - titre: Wikipédia – Polymorphisme (informatique)
    url: https://fr.wikipedia.org/wiki/Polymorphisme_(informatique)
defis:
  - affirmation: "Avec `Forme f = new Cercle()`, c'est la méthode de Cercle qui s'exécute."
    reponse: vrai
    explication: "Le type réel décide, à l'exécution."
    phrase: "Type déclaré (`Forme`) ≠ type réel (`Cercle`) : la méthode du type réel s'exécute."
  - affirmation: "Les attributs et les méthodes `static` sont polymorphes."
    reponse: faux
    explication: "Seules les méthodes d'instance le sont."
    phrase: "Croire que les attributs sont polymorphes : seules les méthodes d'instance le sont, pas les attributs ni les méthodes `static`."
---

## Définition

Le polymorphisme permet d'écrire **un même appel qui se comporte différemment selon l'objet réel**. On manipule des objets par un type commun (classe mère ou interface), et c'est la méthode de la classe réelle qui s'exécute, choisie **à l'exécution** (liaison dynamique).

## Analogie

« Fais ton cri ! » adressé à une ferme : le chien aboie, le chat miaule, la vache meugle. Une seule consigne, plusieurs comportements.

## En Java

```java
import java.util.List;

abstract class Forme {
    abstract double aire();
}

class Cercle extends Forme {
    private final double r;
    Cercle(double r) { this.r = r; }
    @Override double aire() { return Math.PI * r * r; }
}

class Rectangle extends Forme {
    private final double l, h;
    Rectangle(double l, double h) { this.l = l; this.h = h; }
    @Override double aire() { return l * h; }
}

class Plan {
    double aireTotale(List<Forme> formes) {
        double total = 0;
        for (Forme f : formes) total += f.aire(); // la bonne méthode est choisie à l'exécution
        return total;
    }
}
```

## Pièges courants

- Enchaîner des `if (x instanceof Cercle) ... else if (x instanceof Rectangle)` : c'est souvent le signe qu'une méthode redéfinie ferait mieux le travail.
- Croire que les attributs sont polymorphes : seules les méthodes d'instance le sont, pas les attributs ni les méthodes `static`.

## À retenir

- Type déclaré (`Forme`) ≠ type réel (`Cercle`) : la méthode du type réel s'exécute.
- Repose sur la redéfinition (`@Override`) et les interfaces.
- La surcharge est parfois appelée « polymorphisme ad hoc », mais elle est résolue à la compilation.
