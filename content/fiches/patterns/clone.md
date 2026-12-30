---
mot: "CLONE"
titre: "Cloner"
niveau: 2
voir_aussi: ["RELEASE", "TOOLKIT", "REUSING"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "`clone` d'un tableau d'objets partage les objets."
    reponse: vrai
    explication: "Superficiel."
    phrase: "`clone` de tableau est sûr."
  - affirmation: "`clone` copie toujours en profondeur."
    reponse: faux
    explication: "Non."
    phrase: "Croire la copie profonde."
---

## Définition

**Cloner** produit un **double** d'un objet, en copie **superficielle** ou **profonde**.

## Analogie

Photocopier un dossier.

## En Java

```java
class Copy {
    int[] dup(int[] a) { return a.clone(); }   // copie du tableau
}
```

## Pièges courants

- Croire la copie profonde.
- Implémenter `Cloneable` sans soin.

## À retenir

- `clone` de tableau est sûr.
- Superficiel pour les objets.
