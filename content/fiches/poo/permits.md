---
mot: PERMITS
titre: "permits"
niveau: 3
voir_aussi: [SEALED]
docs:
  - titre: "The Java Tutorials – Inheritance"
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
defis:
  - affirmation: "Une classe absente de la liste ne peut pas implémenter le type scellé."
    reponse: vrai
    explication: "Le compilateur refuse."
    phrase: "Liste fermée de sous-types."
  - affirmation: "`permits` ouvre le type à tous."
    reponse: faux
    explication: "Il le ferme."
    phrase: "Oublier `final`, `sealed` ou `non-sealed` sur une fille."
---

## Définition

`permits` **liste les seules classes autorisées** à étendre un type scellé.

## Analogie

Une liste d'invités à l'entrée.

## En Java

```java
sealed interface Forme permits Rond, Carre {}
final class Rond implements Forme {}
final class Carre implements Forme {}
```

## Pièges courants

- Oublier `final`, `sealed` ou `non-sealed` sur une fille.
- Vouloir ajouter une fille hors de la liste.

## À retenir

- Liste fermée de sous-types.
- Le `switch` peut être exhaustif.
