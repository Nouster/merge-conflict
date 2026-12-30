---
mot: "IDIOM"
titre: "Idiome"
niveau: 1
voir_aussi: ["PATTERN", "ACTOR", "GOF"]
docs:
  - titre: "OMG – Spécification UML"
    url: https://www.omg.org/spec/UML/
defis:
  - affirmation: "Le `try-with-resources` est un idiome de Java."
    reponse: vrai
    explication: "Il ferme les ressources."
    phrase: "Un idiome est local au langage."
  - affirmation: "Un idiome vaut à l'identique dans tous les langages."
    reponse: faux
    explication: "Il dépend du langage."
    phrase: "Le confondre avec un patron de conception."
---

## Définition

Un **idiome** est une **tournure propre à un langage** pour un petit problème.

## Analogie

Une expression familière qui ne se traduit pas mot à mot.

## En Java

```java
class Idiom {
    void read(java.io.BufferedReader r) throws java.io.IOException {
        try (r) { r.readLine(); }   // fermeture automatique
    }
}
```

## Pièges courants

- Le confondre avec un patron de conception.
- Copier l'idiome d'un autre langage.

## À retenir

- Un idiome est local au langage.
- Il est plus petit qu'un patron.
