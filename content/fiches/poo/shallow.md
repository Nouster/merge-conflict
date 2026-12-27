---
mot: SHALLOW
titre: "Copie superficielle"
niveau: 3
voir_aussi: [DEEPCOPY, CLONE]
docs:
  - titre: "The Java Tutorials – What Is an Object?"
    url: https://docs.oracle.com/javase/tutorial/java/concepts/object.html
defis:
  - affirmation: "Après une copie superficielle, les éléments sont les mêmes objets."
    reponse: vrai
    explication: "C'est la définition."
    phrase: "Les références sont recopiées."
  - affirmation: "`clone` d'un tableau 2D copie aussi les lignes."
    reponse: faux
    explication: "Seul le premier niveau est copié."
    phrase: "Croire que `clone` copie tout."
---

## Définition

La copie superficielle **duplique le conteneur, pas les objets qu'il référence**.

## Analogie

Photocopier un annuaire sans cloner les abonnés.

## En Java

```java
class Exemple {
  void exemple() {
    int[][] a = {{1}};
    int[][] b = a.clone(); // lignes partagées
  }
}
```

## Pièges courants

- Croire que `clone` copie tout.
- Modifier un objet partagé par les deux copies.

## À retenir

- Les références sont recopiées.
- Les objets restent partagés.
