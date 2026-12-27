---
mot: ADAPTER
titre: "Adaptateur"
niveau: 3
voir_aussi: [DECORATOR, FACADE]
docs:
  - titre: "The Java Tutorials – What Is an Object?"
    url: https://docs.oracle.com/javase/tutorial/java/concepts/object.html
defis:
  - affirmation: "Un adaptateur permet de réutiliser une classe à l'interface différente."
    reponse: vrai
    explication: "C'est son but."
    phrase: "Il traduit, sans ajouter."
  - affirmation: "L'adaptateur ajoute des règles métier."
    reponse: faux
    explication: "Il se contente de convertir."
    phrase: "Adapter au lieu de corriger un code qu'on maîtrise."
---

## Définition

L'adaptateur **convertit une interface en une autre attendue**.

## Analogie

Un adaptateur de prise de voyage.

## En Java

```java
class Exemple {
  void exemple() {
    var liste = java.util.Arrays.asList("a", "b"); // tableau vu comme liste
  }
}
```

## Pièges courants

- Adapter au lieu de corriger un code qu'on maîtrise.
- Mettre de la logique métier dans l'adaptateur.

## À retenir

- Il traduit, sans ajouter.
- Il rend compatible.
