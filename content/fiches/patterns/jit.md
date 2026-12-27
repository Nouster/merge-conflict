---
mot: "JIT"
titre: "JIT"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Le JIT utilise des profils collectés à l'exécution."
    reponse: vrai
    explication: "Optimisations adaptées."
    phrase: "Code chaud."
  - affirmation: "Le JIT compile tout avant le démarrage."
    reponse: faux
    explication: "C'est l'AOT."
    phrase: "Mesurer sans chauffe."
---

## Définition

Le **JIT** **compile à l'exécution** les parties chaudes du code.

## Analogie

Un traducteur qui apprend les phrases fréquentes.

## En Java

```java
class Hot2 { int inc(int x) { return x + 1; } }
```

## Pièges courants

- Mesurer sans chauffe.
- Compter sur une optimisation précise.

## À retenir

- Code chaud.
- Profils.
