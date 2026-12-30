---
mot: LOCAL
titre: "Variable locale"
niveau: 2
voir_aussi: [SCOPE, VARIABLE]
docs:
  - titre: "The Java Tutorials – Variables"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html
defis:
  - affirmation: "Une variable locale doit être initialisée avant lecture."
    reponse: vrai
    explication: "Le compilateur l'exige."
    phrase: "Pas de valeur par défaut."
  - affirmation: "Elle vaut 0 par défaut comme un champ."
    reponse: faux
    explication: "Seuls les champs ont une valeur par défaut."
    phrase: "La lire sans l'avoir initialisée."
---

## Définition

Une variable locale est **déclarée dans une méthode ou un bloc** et n'existe que là.

## Analogie

Un brouillon jeté après l'exercice.

## En Java

```java
class Exemple {
  void exemple() {
    int total = 0;
    for (int i = 0; i < 2; i++) { int double_ = i * 2; total += double_; }
  }
}
```

## Pièges courants

- La lire sans l'avoir initialisée.
- La croire partagée entre fils.

## À retenir

- Pas de valeur par défaut.
- Elle vit sur la pile.
