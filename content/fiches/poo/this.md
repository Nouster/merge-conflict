---
mot: THIS
titre: this
niveau: 1
voir_aussi: [CONSTRUCTEUR, ATTRIBUT, SUPER, INSTANCE]
docs:
  - titre: The Java Tutorials – Using the this Keyword
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/thiskey.html
defis:
  - affirmation: "Dans un constructeur, `x = x;` affecte le paramètre à l'attribut."
    reponse: faux
    explication: "Il affecte le paramètre à lui-même ; il faut `this.x = x;`."
    phrase: "Écrire `x = x;` dans le constructeur : on affecte le paramètre à lui-même, l'attribut reste à 0."
  - affirmation: "`this(...)` appelle un autre constructeur de la même classe."
    reponse: vrai
    explication: "Il doit être en première ligne."
    phrase: "`this(...)` : un autre constructeur, en première ligne."
---

## Définition

`this` est une référence vers **l'objet courant**, celui sur lequel la méthode est appelée. On l'utilise pour distinguer un attribut d'un paramètre du même nom, pour passer l'objet courant à une autre méthode, ou, sous la forme `this(...)`, pour appeler un autre constructeur de la même classe.

## Analogie

Quand quelqu'un dit « moi », le mot désigne une personne différente selon qui parle. `this`, c'est le « moi » de l'objet.

## En Java

```java
class Point {
    private final int x;
    private final int y;

    Point(int x, int y) {
        this.x = x;   // attribut x ← paramètre x
        this.y = y;
    }

    Point() {
        this(0, 0);   // appelle l'autre constructeur
    }

    Point deplace(int dx, int dy) {
        return new Point(this.x + dx, this.y + dy);
    }

    boolean estAuMemeEndroitQue(Point autre) {
        return this.x == autre.x && this.y == autre.y;
    }
}
```

## Pièges courants

- Écrire `x = x;` dans le constructeur : on affecte le paramètre à lui-même, l'attribut reste à 0.
- `this` n'existe pas dans une méthode `static` : il n'y a pas d'objet courant.

## À retenir

- `this.attribut` : l'attribut de l'objet courant.
- `this(...)` : un autre constructeur, en première ligne.
- En Python, l'équivalent s'appelle `self`.
