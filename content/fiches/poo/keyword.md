---
mot: KEYWORD
titre: "Mot-clé"
niveau: 1
voir_aussi: [NAME]
docs:
  - titre: "JLS – Lexical Structure"
    url: https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html
defis:
  - affirmation: "`while` est un mot-clé."
    reponse: vrai
    explication: "Il introduit une boucle."
    phrase: "Sens fixé par le langage."
  - affirmation: "On peut redéfinir le sens d'un mot-clé."
    reponse: faux
    explication: "Son sens est fixé par le langage."
    phrase: "Vouloir nommer une variable `class` ou `new`."
---

## Définition

Un mot-clé est un **mot réservé par le langage**, qui a un sens fixe et ne peut pas servir de nom.

## Analogie

Les panneaux du code de la route : leur sens est déjà pris.

## En Java

```java
class Exemple {
  void exemple() {
    int compteur = 0; // int est un mot-clé, compteur est un nom
  }
}
```

## Pièges courants

- Vouloir nommer une variable `class` ou `new`.
- Croire que `var` est un mot réservé : c'est un nom de type réservé.

## À retenir

- Sens fixé par le langage.
- Toujours en minuscules en Java.
