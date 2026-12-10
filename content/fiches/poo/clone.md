---
mot: CLONE
titre: clone()
niveau: 3
voir_aussi: [DEEPCOPY, DEFENSIVE, OBJECT, ALIAS]
docs:
  - titre: Oracle – Object.clone
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone()
defis:
  - affirmation: "`clone()` fait toujours une copie complète."
    reponse: faux
    explication: "Par défaut, elle est superficielle : les objets contenus restent partagés."
    phrase: "Cloner un objet qui contient une liste : les deux objets partagent la même liste."
  - affirmation: "Il est souvent plus simple d'écrire un constructeur de copie."
    reponse: vrai
    explication: "`clone()` est protégée, demande `Cloneable` et a une conception fragile."
    phrase: "Préférer un constructeur de copie."
---

## Définition

**`clone()`** est une méthode d'`Object` qui **copie un objet**. Sa copie est **superficielle** : les attributs sont recopiés, mais les objets qu'ils référencent restent **partagés** avec l'original.

## Analogie

Photocopier un classeur : la copie a la même table des matières, mais les pochettes à l'intérieur sont celles de l'original.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Panier {
    List<String> articles = new ArrayList<>();

    Panier() { }
    Panier(Panier autre) {                          // constructeur de copie
        this.articles = new ArrayList<>(autre.articles);
    }
}
```

## Pièges courants

- Cloner un objet qui contient une liste : les deux objets partagent la même liste.
- Oublier `Cloneable` : `CloneNotSupportedException`.

## À retenir

- Copie de surface par défaut.
- Préférer un constructeur de copie.
