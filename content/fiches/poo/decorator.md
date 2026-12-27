---
mot: DECORATOR
titre: "Décorateur"
niveau: 3
voir_aussi: [ADAPTER, PROXY]
docs:
  - titre: "The Java Tutorials – What Is an Object?"
    url: https://docs.oracle.com/javase/tutorial/java/concepts/object.html
defis:
  - affirmation: "Un décorateur respecte l'interface de l'objet enveloppé."
    reponse: vrai
    explication: "C'est ce qui le rend interchangeable."
    phrase: "Même interface, comportement ajouté."
  - affirmation: "Un décorateur modifie le code de la classe enveloppée."
    reponse: faux
    explication: "Il l'entoure sans la changer."
    phrase: "Empiler tant de couches qu'on ne sait plus qui fait quoi."
---

## Définition

Le décorateur **enveloppe un objet de même interface pour ajouter un comportement**.

## Analogie

Une coque de téléphone : mêmes boutons, une protection de plus.

## En Java

```java
class Exemple {
  void exemple() {
    var r = new java.io.BufferedReader(new java.io.StringReader("a"));
  }
}
```

## Pièges courants

- Empiler tant de couches qu'on ne sait plus qui fait quoi.
- Le confondre avec l'héritage, figé à la compilation.

## À retenir

- Même interface, comportement ajouté.
- Les couches se combinent.
