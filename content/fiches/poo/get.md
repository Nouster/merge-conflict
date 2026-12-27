---
mot: GET
titre: "Méthode get"
niveau: 1
voir_aussi: [LIST, INDEX, GETTER]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "`get` laisse l'élément dans la liste."
    reponse: vrai
    explication: "C'est une lecture."
    phrase: "Les positions commencent à 0."
  - affirmation: "`liste[0]` lit le premier élément d'une `List`."
    reponse: faux
    explication: "Les crochets sont réservés aux tableaux."
    phrase: "Appeler `get(size())` : la position n'existe pas."
---

## Définition

`get` annonce une **lecture**, sans rien retirer : `liste.get(i)` lit une position, `map.get(cle)` lit la valeur d'une clé (`null` si elle est absente), `getNom()` lit un champ.

## Analogie

Lire la page 3 d'un classeur sans l'arracher.

## En Java

```java
class Exemple {
  void exemple() {
    var noms = java.util.List.of("Ada", "Alan");
    String premier = noms.get(0); // "Ada"
  }
}
```

## Pièges courants

- Appeler `get(size())` : la position n'existe pas.
- Utiliser des crochets sur une liste comme sur un tableau.

## À retenir

- Les positions commencent à 0.
- `get` ne modifie rien.
