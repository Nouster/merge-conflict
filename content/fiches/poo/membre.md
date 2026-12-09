---
mot: "MEMBRE"
titre: "Membre"
niveau: 1
voir_aussi: ["ATTRIBUT", "METHODE", "SOUSCLASSE"]
docs:
  - titre: The Java Tutorials – Classes
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/classes.html
defis:
  - affirmation: "Les constructeurs sont des membres hérités par les sous-classes."
    reponse: faux
    explication: "Ils n'en font pas partie : ils ne sont pas hérités."
    phrase: "Compter le constructeur parmi les membres hérités : il n'est pas hérité."
  - affirmation: "Un attribut et une méthode sont tous deux des membres d'une classe."
    reponse: vrai
    explication: "Un constructeur, lui, n'en est pas un."
    phrase: "Attributs et méthodes d'une classe."
---

## Définition

Un **membre** est un **élément défini dans une classe** : un attribut ou une méthode. On y accède avec un point : `chat.nom`, `chat.manger()`. Les sous-classes héritent des membres visibles.

## Analogie

Les pièces et les équipements d'une maison : chaque élément fait partie de la maison.

## En Java

```java
class Chat {
    String nom;              // membre : attribut

    void manger() { }        // membre : méthode
}
```

## Pièges courants

- Compter le constructeur parmi les membres hérités : il n'est pas hérité.
- Croire que tous les membres sont accessibles : leur visibilité en décide.

## À retenir

- Attributs et méthodes d'une classe.
- On y accède avec un point.
