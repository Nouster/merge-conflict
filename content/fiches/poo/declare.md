---
mot: DECLARE
titre: "Déclarer"
niveau: 1
voir_aussi: [VARIABLE, TYPE]
docs:
  - titre: "The Java Tutorials – Variables"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html
defis:
  - affirmation: "En Java, on déclare avant d'utiliser."
    reponse: vrai
    explication: "Le compilateur l'exige."
    phrase: "Type puis nom."
  - affirmation: "`var x;` compile sans valeur."
    reponse: faux
    explication: "Sans valeur, aucun type ne peut être déduit."
    phrase: "Lire une variable locale jamais initialisée."
---

## Définition

Déclarer, c'est **annoncer** avant d'utiliser : le **nom et le type** d'une variable, ou avec `throws` l'**exception** qu'une méthode peut lancer, que l'appelant devra traiter.

## Analogie

Réserver une place à table avec un nom dessus.

## En Java

```java
class Exemple {
  void exemple() {
    int age;          // déclaration
    age = 30;         // affectation
    var nom = "Ada";  // type déduit
  }
}
```

## Pièges courants

- Lire une variable locale jamais initialisée.
- Déclarer deux fois le même nom dans le même bloc.

## À retenir

- Type puis nom.
- `var` déduit le type à partir de la valeur.
