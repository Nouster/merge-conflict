---
mot: WHILE
titre: "Boucle while"
niveau: 2
voir_aussi: [LOOP, FOR]
docs:
  - titre: "The Java Tutorials – The while and do-while Statements"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/while.html
defis:
  - affirmation: "Un `while` peut ne jamais s'exécuter."
    reponse: vrai
    explication: "La condition est testée d'abord."
    phrase: "Testée avant le corps."
  - affirmation: "Un `while` exécute toujours son corps une fois."
    reponse: faux
    explication: "C'est `do ... while`."
    phrase: "Oublier de faire évoluer la condition."
---

## Définition

`while` **répète tant qu'une condition est vraie**, testée avant chaque tour.

## Analogie

Remplir un seau tant qu'il n'est pas plein.

## En Java

```java
class Exemple {
  void exemple() {
    int n = 0;
    while (n < 3) n++;
  }
}
```

## Pièges courants

- Oublier de faire évoluer la condition.
- Confondre avec `do ... while`, qui passe au moins une fois.

## À retenir

- Testée avant le corps.
- Idéale si le nombre de tours est inconnu.
