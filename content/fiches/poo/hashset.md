---
mot: HASHSET
titre: "HashSet"
niveau: 2
voir_aussi: [SET, TREESET]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "Un `HashSet` ignore un ajout en double."
    reponse: vrai
    explication: "`add` renvoie alors `false`."
    phrase: "Pas de doublons."
  - affirmation: "Il conserve l'ordre d'insertion."
    reponse: faux
    explication: "`LinkedHashSet` le fait."
    phrase: "Attendre un ordre de parcours stable."
---

## Définition

`HashSet` est un **ensemble sans doublons fondé sur le hachage**, rapide à interroger.

## Analogie

Une liste d'invités où chacun figure une fois.

## En Java

```java
class Exemple {
  void exemple() {
    var s = new java.util.HashSet<String>();
    s.add("a"); s.add("a"); // taille 1
  }
}
```

## Pièges courants

- Attendre un ordre de parcours stable.
- Redéfinir `equals` sans `hashCode`.

## À retenir

- Pas de doublons.
- Aucun ordre garanti.
