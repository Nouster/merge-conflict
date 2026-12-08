---
mot: NEW
titre: new
niveau: 1
voir_aussi: [CONSTRUCTEUR, INSTANCE, OBJET, FABRIQUE]
docs:
  - titre: The Java Tutorials – Creating Objects
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/objectcreation.html
defis:
  - affirmation: "`Panier p;` crée un objet Panier."
    reponse: faux
    explication: "Sans `new`, la variable vaut `null`."
    phrase: "Déclarer une variable ne crée pas d'objet : `Panier p;` vaut `null` tant qu'on n'a pas fait `new`."
  - affirmation: "Java n'a pas de `delete` : le garbage collector libère les objets inutilisés."
    reponse: vrai
    explication: "On ne libère jamais la mémoire à la main."
    phrase: "Pas de `delete` en Java : le garbage collector libère les objets inutilisés."
---

## Définition

`new` est le mot-clé qui **crée une instance** : il réserve la mémoire de l'objet, initialise ses attributs à leur valeur par défaut, appelle le constructeur, puis renvoie une référence vers l'objet. Un objet devenu inaccessible est libéré automatiquement par le *garbage collector*.

## Analogie

Passer commande à l'usine : `new` lance la fabrication d'un exemplaire neuf selon le plan (la classe), et on reçoit son numéro de suivi (la référence).

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Panier {
    private final List<String> articles = new ArrayList<>();

    void ajouter(String article) {
        articles.add(article);
    }

    int taille() {
        return articles.size();
    }
}

class DemoNew {
    void demo() {
        Panier p = new Panier();       // instanciation
        p.ajouter("clavier");
        Panier vide = new Panier();    // un autre objet, indépendant
        var memeType = new Panier();   // inférence de type (Java 10+)
    }
}
```

## Pièges courants

- Déclarer une variable ne crée pas d'objet : `Panier p;` vaut `null` tant qu'on n'a pas fait `new`.
- Multiplier les `new` d'une classe concrète partout couple fortement le code : une fabrique ou l'injection de dépendances aident.
- On ne peut pas faire `new` sur une interface ou une classe abstraite.

## À retenir

- `new Classe(...)` = mémoire + constructeur + référence.
- Pas de `delete` en Java : le garbage collector libère les objets inutilisés.
- Python et Kotlin n'ont pas de `new` : on appelle directement la classe.
