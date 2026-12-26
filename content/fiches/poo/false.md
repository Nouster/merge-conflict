---
mot: "FALSE"
titre: "Valeur false"
niveau: 1
voir_aussi: ["TRUE", BOOLEAN]
docs:
  - titre: "The Java Tutorials – Primitive Data Types"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html
defis:
  - affirmation: "`!true` vaut `false`."
    reponse: vrai
    explication: "`!` est la négation."
    phrase: "Valeur par défaut d'un champ `boolean`."
  - affirmation: "En Java, `0` est égal à `false`."
    reponse: faux
    explication: "Les types sont distincts."
    phrase: "Écrire `if (ok == false)` au lieu de `if (!ok)`."
---

## Définition

`false` est la **valeur booléenne d'une condition non vérifiée**.

## Analogie

Un interrupteur en position éteinte.

## En Java

```java
class Exemple {
  void exemple() {
    boolean ouvert = 3 > 5; // false
  }
}
```

## Pièges courants

- Écrire `if (ok == false)` au lieu de `if (!ok)`.
- Croire que `0` vaut `false`.

## À retenir

- Valeur par défaut d'un champ `boolean`.
- `!` l'inverse.
