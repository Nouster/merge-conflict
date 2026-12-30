---
mot: VIEW
titre: "Vue"
niveau: 3
voir_aussi: [MAP, LIST]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "Modifier une vue `subList` modifie la liste."
    reponse: vrai
    explication: "C'est une vue."
    phrase: "Pas de recopie."
  - affirmation: "`keySet` renvoie une copie."
    reponse: faux
    explication: "Retirer une clé retire l'entrée."
    phrase: "Modifier la source pendant qu'on lit la vue."
---

## Définition

Une vue **montre les données d'un autre objet** sans les copier.

## Analogie

Une fenêtre sur une pièce.

## En Java

```java
class Exemple {
  void exemple() {
    var l = new java.util.ArrayList<>(java.util.List.of(1, 2, 3));
    var v = l.subList(0, 2);
    v.set(0, 9); // l change aussi
  }
}
```

## Pièges courants

- Modifier la source pendant qu'on lit la vue.
- Confondre vue et copie.

## À retenir

- Pas de recopie.
- Les changements se voient des deux côtés.
