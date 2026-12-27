---
mot: "LOOK"
titre: "Regard en avance"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un analyseur LL(1) décide avec un seul symbole d'avance."
    reponse: vrai
    explication: "Grammaire adaptée."
    phrase: "Un jeton souvent."
  - affirmation: "Un lookahead consomme toujours le symbole."
    reponse: faux
    explication: "Il regarde."
    phrase: "Regarder trop loin."
---

## Définition

Le **lookahead** regarde **les symboles suivants** avant de décider.

## Analogie

Regarder la marche avant de poser le pied.

## En Java

```java
class Peek { int next(int[] in, int i) { return i + 1 < in.length ? in[i + 1] : -1; } }
```

## Pièges courants

- Regarder trop loin.
- Oublier la fin.

## À retenir

- Un jeton souvent.
- LL(1).
