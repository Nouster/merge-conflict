---
mot: LITERAL
titre: "Littéral"
niveau: 1
voir_aussi: [STRING, INT, CONSTANT]
docs:
  - titre: "JLS – Lexical Structure"
    url: https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html
defis:
  - affirmation: "`\"abc\"` est un littéral."
    reponse: vrai
    explication: "C'est une chaîne écrite en dur."
    phrase: "Un littéral est une valeur brute."
  - affirmation: "`010` vaut dix en Java."
    reponse: faux
    explication: "Un zéro en tête désigne l'octal : il vaut huit."
    phrase: "Écrire un grand nombre sans le `L` alors qu'il dépasse `int`."
---

## Définition

Un littéral est une **valeur écrite directement dans le code** : `42`, `'a'`, `"texte"`, `true`.

## Analogie

Un prix imprimé sur l'emballage, et non calculé à la caisse.

## En Java

```java
class Exemple {
  void exemple() {
    int million = 1_000_000; // littéral entier
    long grand = 3_000_000_000L; // suffixe L
  }
}
```

## Pièges courants

- Écrire un grand nombre sans le `L` alors qu'il dépasse `int`.
- Répéter la même valeur partout au lieu d'en faire une constante nommée.

## À retenir

- Un littéral est une valeur brute.
- `_` aide à lire les grands nombres.
