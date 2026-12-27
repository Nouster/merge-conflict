---
mot: FIND
titre: "Rechercher (find)"
niveau: 1
voir_aussi: [LIST, SORT, INDEX]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "`indexOf` renvoie -1 en cas d'absence."
    reponse: vrai
    explication: "Aucune position n'est négative."
    phrase: "Une liste se parcourt en entier."
  - affirmation: "Chercher dans une `ArrayList` est immédiat quelle que soit sa taille."
    reponse: faux
    explication: "Il faut comparer les éléments un à un."
    phrase: "Parcourir une grande liste à chaque fois au lieu d'utiliser une `Map`."
---

## Définition

Rechercher, c'est **retrouver un élément** selon un critère. En Java : `indexOf`, `contains` ou un flux.

## Analogie

Chercher un nom dans une liste d'invités.

## En Java

```java
class Exemple {
  void exemple() {
    var noms = java.util.List.of("Ada", "Alan");
    int pos = noms.indexOf("Alan"); // 1
  }
}
```

## Pièges courants

- Parcourir une grande liste à chaque fois au lieu d'utiliser une `Map`.
- Oublier que `indexOf` renvoie -1 si rien n'est trouvé.

## À retenir

- Une liste se parcourt en entier.
- Une `Map` retrouve par clé.
