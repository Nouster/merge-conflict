---
mot: ASSIGN
titre: "Affectation"
niveau: 1
voir_aussi: [VARIABLE, OPERATOR]
docs:
  - titre: "The Java Tutorials – Operators"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/operators.html
defis:
  - affirmation: "`x += 2` ajoute 2 à `x`."
    reponse: vrai
    explication: "C'est une affectation composée."
    phrase: "`=` affecte, `==` compare."
  - affirmation: "`b = a` copie toujours l'objet désigné par `a`."
    reponse: faux
    explication: "Seule la référence est copiée."
    phrase: "Écrire `==` à la place de `=` ou l'inverse."
---

## Définition

Affecter, c'est **donner une valeur à une variable** avec `=`. La valeur de droite va dans la variable de gauche.

## Analogie

Coller une étiquette neuve sur un tiroir.

## En Java

```java
class Exemple {
  void exemple() {
    int score;
    score = 10; // affectation
    score += 5; // 15
  }
}
```

## Pièges courants

- Écrire `==` à la place de `=` ou l'inverse.
- Croire qu'affecter un objet le copie : on copie la référence.

## À retenir

- `=` affecte, `==` compare.
- Droite vers gauche.
