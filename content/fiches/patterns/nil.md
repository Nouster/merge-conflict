---
mot: "NIL"
titre: "nil"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "En Go, on teste `err != nil` après chaque appel qui peut échouer."
    reponse: vrai
    explication: "Convention."
    phrase: "Vérifier."
  - affirmation: "`nil` vaut zéro en tout contexte."
    reponse: faux
    explication: "Non."
    phrase: "Ignorer l'erreur renvoyée."
---

## Définition

`nil` est la **valeur « rien »** de plusieurs langages ; Java dit `null`.

## Analogie

Une case vide.

## En Java

```java
class Nil { String s = null;   // équivalent Java
}
```

## Pièges courants

- Ignorer l'erreur renvoyée.
- Comparer sans garde.

## À retenir

- Vérifier.
- Types optionnels.
