---
mot: "GET"
titre: "get"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "`Future.get` bloque le thread appelant."
    reponse: vrai
    explication: "Jusqu'au résultat."
    phrase: "Avec délai."
  - affirmation: "`get` ne bloque jamais."
    reponse: faux
    explication: "Si."
    phrase: "`get` sans délai."
---

## Définition

`get` **récupère** une valeur ou une ressource.

## Analogie

Aller chercher un colis.

## En Java

```java
class Gt { int wait(java.util.concurrent.Future<Integer> f) throws Exception { return f.get(); } }
```

## Pièges courants

- `get` sans délai.
- Appeler `Optional.get` sans vérifier.

## À retenir

- Avec délai.
- `orElse`.
