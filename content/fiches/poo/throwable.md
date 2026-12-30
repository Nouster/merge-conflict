---
mot: THROWABLE
titre: "Throwable"
niveau: 3
voir_aussi: [EXCEPTION, ERROR]
docs:
  - titre: "The Java Tutorials – What Is an Exception?"
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/definition.html
defis:
  - affirmation: "`Error` descend de `Throwable`."
    reponse: vrai
    explication: "C'est la racine."
    phrase: "Deux branches : `Exception`, `Error`."
  - affirmation: "`Throwable` est une interface."
    reponse: faux
    explication: "C'est une classe."
    phrase: "Attraper `Throwable` et masquer une `Error`."
---

## Définition

`Throwable` est **la racine de tout ce qui peut être lancé** : `Exception` et `Error`.

## Analogie

La famille des alertes, petites et graves.

## En Java

```java
class Essai { void f() { try { } catch (Throwable t) { throw t; } } }
```

## Pièges courants

- Attraper `Throwable` et masquer une `Error`.
- Étendre directement `Throwable` sans raison.

## À retenir

- Deux branches : `Exception`, `Error`.
- `catch` peut viser n'importe laquelle.
