---
mot: SORT
titre: "Trier (sort)"
niveau: 1
voir_aussi: [LIST, ARRAY, FIND]
docs:
  - titre: "The Java Tutorials – Arrays"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html
defis:
  - affirmation: "`Arrays.sort` réordonne le tableau reçu."
    reponse: vrai
    explication: "Il ne renvoie pas de copie."
    phrase: "Le tri modifie sur place."
  - affirmation: "`List.of(...).sort(null)` fonctionne."
    reponse: faux
    explication: "La liste est non modifiable et lève une exception."
    phrase: "Appeler un tri sur une liste non modifiable comme `List.of`."
---

## Définition

Trier, c'est **ranger des éléments dans un ordre**. Java offre `Arrays.sort` et `List.sort`.

## Analogie

Ranger des livres par ordre alphabétique.

## En Java

```java
class Exemple {
  void exemple() {
    int[] notes = {3, 1, 2};
    java.util.Arrays.sort(notes); // {1, 2, 3}
  }
}
```

## Pièges courants

- Appeler un tri sur une liste non modifiable comme `List.of`.
- Attendre une copie triée : le tri modifie la liste d'origine.

## À retenir

- Le tri modifie sur place.
- Un comparateur choisit l'ordre.
