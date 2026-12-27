---
mot: BEHAVIOR
titre: "Comportement"
niveau: 1
voir_aussi: [STATE, METHOD, OBJECT]
docs:
  - titre: "The Java Tutorials – What Is an Object?"
    url: https://docs.oracle.com/javase/tutorial/java/concepts/object.html
defis:
  - affirmation: "Le comportement d'un objet est porté par ses méthodes."
    reponse: vrai
    explication: "C'est la définition en objet."
    phrase: "État + comportement = objet."
  - affirmation: "Les champs d'un objet sont son comportement."
    reponse: faux
    explication: "Les champs forment l'état."
    phrase: "Mettre toute la logique hors de la classe et n'y laisser que des données."
---

## Définition

Le comportement d'un objet est **ce qu'il sait faire** : ses méthodes. Il agit souvent sur l'état de l'objet.

## Analogie

Une télécommande : les boutons sont le comportement, la chaîne affichée est l'état.

## En Java

```java
class Lampe {
  private boolean allumee;
  void basculer() { allumee = !allumee; } // comportement
}
```

## Pièges courants

- Mettre toute la logique hors de la classe et n'y laisser que des données.
- Confondre le comportement (les méthodes) avec les valeurs (les champs).

## À retenir

- État + comportement = objet.
- Le comportement se code en méthodes.
