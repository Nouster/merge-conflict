---
mot: OBJET
titre: Objet
niveau: 2
voir_aussi: [CLASSE, INSTANCE, NEW, ATTRIBUTE]
docs:
  - titre: The Java Tutorials – Objects
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/objects.html
  - titre: The Java Tutorials – What Is an Object?
    url: https://docs.oracle.com/javase/tutorial/java/concepts/object.html
defis:
  - affirmation: "`c = a` ne copie pas l'objet : les deux variables désignent le même."
    reponse: vrai
    explication: "Une variable contient une référence."
    phrase: "Une variable ne contient pas l'objet mais une **référence** vers lui : `c = a` ne copie pas l'objet."
  - affirmation: "`==` compare le contenu de deux objets."
    reponse: faux
    explication: "Il compare les références ; `equals` compare le contenu."
    phrase: "Comparer deux objets avec `==` compare les références, pas le contenu : utiliser `equals`."
---

## Définition

Un objet est un **exemplaire concret** créé à partir d'une classe. Il a son propre **état** (les valeurs de ses attributs) et un **comportement** (les méthodes de sa classe). Deux objets de la même classe sont indépendants : modifier l'un ne change pas l'autre.

## Analogie

À partir d'un même moule à gâteau, on obtient plusieurs gâteaux : même forme, mais chacun peut avoir son glaçage.

## En Java

```java
class Voiture {
    String couleur;
    int kilometres;

    void rouler(int km) {
        kilometres += km;
    }
}

class Garage {
    void demo() {
        Voiture a = new Voiture();
        Voiture b = new Voiture();
        a.couleur = "rouge";
        b.couleur = "bleue";
        a.rouler(120);
        // a : rouge, 120 km — b : bleue, 0 km

        Voiture c = a;   // c et a désignent le MÊME objet
        c.rouler(10);    // a.kilometres vaut maintenant 130
    }
}
```

## Pièges courants

- Une variable ne contient pas l'objet mais une **référence** vers lui : `c = a` ne copie pas l'objet.
- Comparer deux objets avec `==` compare les références, pas le contenu : utiliser `equals`.
- Utiliser une variable qui vaut `null` provoque une `NullPointerException`.

## À retenir

- Objet = état + comportement + identité.
- On le crée avec `new`, on le manipule par une référence.
- `==` : même objet ? `equals` : même contenu ?
