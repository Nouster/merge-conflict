---
mot: "LIST"
titre: "Liste"
niveau: 1
voir_aussi: ["PATTERN", "ACTOR", "GOF"]
docs:
  - titre: "OMG – Spécification UML"
    url: https://www.omg.org/spec/UML/
defis:
  - affirmation: "Une liste accepte deux fois le même élément."
    reponse: vrai
    explication: "Contrairement à un ensemble."
    phrase: "Une liste garde l'ordre d'insertion."
  - affirmation: "Une liste trie ses éléments toute seule."
    reponse: faux
    explication: "Elle garde l'ordre d'ajout."
    phrase: "Confondre avec un ensemble, qui refuse les doublons."
---

## Définition

Une **liste** est une collection **ordonnée** qui accepte les **doublons**.

## Analogie

Une file de chansons : l'ordre compte et un titre peut revenir.

## En Java

```java
class Songs {
    java.util.List<String> queue = new java.util.ArrayList<>(java.util.List.of("a", "a"));   // doublons admis
}
```

## Pièges courants

- Confondre avec un ensemble, qui refuse les doublons.
- Chercher sans cesse par valeur dans une grande liste.

## À retenir

- Une liste garde l'ordre d'insertion.
- On y accède par position.
