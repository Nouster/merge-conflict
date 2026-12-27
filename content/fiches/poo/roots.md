---
mot: ROOTS
titre: "Racines du GC"
niveau: 3
voir_aussi: [HEAP, GARBAGE]
docs:
  - titre: "The Java Tutorials – About the Java Technology"
    url: https://docs.oracle.com/javase/tutorial/getStarted/intro/definition.html
defis:
  - affirmation: "Deux objets qui ne se référencent qu'entre eux peuvent être libérés."
    reponse: vrai
    explication: "Aucune racine ne les atteint."
    phrase: "Inaccessible, donc récupérable."
  - affirmation: "Le GC compte seulement les références."
    reponse: faux
    explication: "Il suit l'accessibilité depuis les racines."
    phrase: "Garder par oubli une référence statique."
---

## Définition

Les racines sont **les points de départ** depuis lesquels le ramasse-miettes cherche les objets vivants.

## Analogie

Les clés d'un trousseau : ce qu'on atteint reste.

## En Java

```java
class Cache { static java.util.List<Object> liste = new java.util.ArrayList<>(); } // racine statique
```

## Pièges courants

- Garder par oubli une référence statique.
- Croire qu'un cycle d'objets empêche la libération.

## À retenir

- Inaccessible, donc récupérable.
- Piles et statiques sont des racines.
