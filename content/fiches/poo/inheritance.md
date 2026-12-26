---
mot: INHERITANCE
titre: Héritage
niveau: 1
voir_aussi: [REDEFINITION, SUPER, COMPOSITION, ABSTRAITE]
docs:
  - titre: The Java Tutorials – Inheritance
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
  - titre: The Java Tutorials – Overriding and Hiding Methods
    url: https://docs.oracle.com/javase/tutorial/java/IandI/override.html
defis:
  - affirmation: "Toutes les classes Java héritent implicitement de `Object`."
    reponse: vrai
    explication: "Même sans `extends`."
    phrase: "Toutes les classes héritent implicitement de `Object`."
  - affirmation: "Une classe fille accède directement aux attributs `private` de sa mère."
    reponse: faux
    explication: "Il faut `protected` ou des accesseurs."
    phrase: "Oublier que les membres `private` de la mère ne sont pas accessibles dans la fille : utiliser `protected` ou des accesseurs."
---

## Définition

L'héritage permet à une classe (la **classe fille**) de reprendre les attributs et les méthodes d'une autre classe (la **classe mère**), puis d'en ajouter ou d'en modifier. En Java, on l'écrit avec le mot-clé `extends`. Une classe ne peut hériter que d'**une seule** classe.

## Analogie

Un vélo électrique *est un* vélo : il a tout ce qu'a un vélo (pédales, guidon, freins), plus une batterie. On ne redécrit pas le vélo, on décrit seulement ce qui change.

## En Java

```java
class Animal {
    protected final String nom;

    Animal(String nom) {
        this.nom = nom;
    }

    String crier() {
        return "...";
    }
}

class Chat extends Animal {
    Chat(String nom) {
        super(nom); // appelle le constructeur de Animal
    }

    @Override
    String crier() {
        return nom + " : miaou";
    }
}

// Animal a = new Chat("Félix");
// a.crier(); → "Félix : miaou"
```

## Pièges courants

- Hériter pour réutiliser du code alors que la relation n'est pas « *est un* » : préférer la composition (« *a un* »).
- Oublier que les membres `private` de la mère ne sont pas accessibles dans la fille : utiliser `protected` ou des accesseurs.
- Oublier d'appeler `super(...)` quand la classe mère n'a pas de constructeur sans paramètre : le code ne compile pas.

## À retenir

- `class Fille extends Mere` : une seule classe mère en Java.
- Toutes les classes héritent implicitement de `Object`.
- Une classe `final` ne peut pas avoir de fille.
