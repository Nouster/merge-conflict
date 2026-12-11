---
mot: INSTANCE
titre: Instance
niveau: 1
voir_aussi: [OBJET, CLASSE, NEW, STATIQUE]
docs:
  - titre: The Java Tutorials – Understanding Class Members
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html
defis:
  - affirmation: "Chaque instance a sa propre valeur pour un attribut d'instance."
    reponse: vrai
    explication: "Seul un attribut `static` est partagé."
    phrase: "Croire qu'un attribut d'instance est partagé : chaque instance a le sien."
  - affirmation: "Une méthode `static` peut appeler une méthode d'instance sans objet."
    reponse: faux
    explication: "Erreur : « non-static method cannot be referenced from a static context »."
    phrase: "Appeler une méthode d'instance depuis une méthode `static` sans objet : « non-static method cannot be referenced from a static context »."
---

## Définition

Une instance est un objet **vu depuis sa classe** : « ce chat est une instance de la classe `Chat` ». Instancier, c'est créer un objet avec `new`. Les attributs et méthodes non `static` sont dits **d'instance** : ils existent pour chaque objet.

## Analogie

Chaque exemplaire imprimé d'un livre est une instance du même livre : même texte, mais on peut annoter le sien sans toucher aux autres.

## En Java

```java
class Compteur {
    private int valeur;              // attribut d'instance : un par objet
    private static int instances;    // attribut de classe : un seul en tout

    Compteur() {
        instances++;
    }

    void incrementer() {
        valeur++;
    }

    static int nombreInstances() {
        return instances;
    }
}

class DemoInstance {
    void demo() {
        Compteur a = new Compteur();
        Compteur b = new Compteur();
        a.incrementer();
        boolean estUnCompteur = a instanceof Compteur; // true
        // a.valeur = 1, b.valeur = 0, Compteur.nombreInstances() = 2
    }
}
```

## Pièges courants

- Appeler une méthode d'instance depuis une méthode `static` sans objet : « non-static method cannot be referenced from a static context ».
- Croire qu'un attribut d'instance est partagé : chaque instance a le sien.

## À retenir

- Instance = objet d'une classe donnée ; instancier = `new`.
- « D'instance » (un par objet) s'oppose à « de classe » (`static`, un seul).
- `instanceof` teste si un objet est une instance d'un type.
