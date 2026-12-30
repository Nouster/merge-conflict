---
mot: "TRUE"
titre: "Valeur true"
niveau: 1
voir_aussi: ["FALSE", BOOLEAN]
docs:
  - titre: "The Java Tutorials – Primitive Data Types"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html
defis:
  - affirmation: "Un `boolean` vaut `true` ou `false`."
    reponse: vrai
    explication: "Il n'y a pas d'autre valeur."
    phrase: "Deux valeurs seulement."
  - affirmation: "En Java, `1` peut servir de condition."
    reponse: faux
    explication: "Java exige un `boolean`."
    phrase: "Écrire `if (ok == true)` au lieu de `if (ok)`."
---

## Définition

`true` est l'une des **deux valeurs du type `boolean`** : la condition est vérifiée.

## Analogie

Un interrupteur en position allumée.

## En Java

```java
class Exemple {
  void exemple() {
    boolean majeur = 20 >= 18; // true
  }
}
```

## Pièges courants

- Écrire `if (ok == true)` au lieu de `if (ok)`.
- Croire que `1` vaut `true` comme en C.

## À retenir

- Deux valeurs seulement.
- Une comparaison en produit une.
