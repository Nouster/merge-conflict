---
mot: VECTOR
titre: Vector
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Vector
  url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Vector.html
defis:
- affirmation: ArrayList est le choix habituel quand un seul fil d'exécution utilise la liste.
  reponse: vrai
  explication: ArrayList est le choix courant pour une liste.
  phrase: ArrayList est le choix courant pour une liste.
- affirmation: Vector est le choix à faire par défaut pour toute nouvelle liste Java.
  reponse: faux
  explication: Préférer ArrayList, sans verrou inutile.
  phrase: 'Choisir Vector par défaut : préférer ArrayList, sans verrou inutile.'
---

## Définition

Liste Java à tableau redimensionnable dont **chaque méthode est synchronisée**. Elle date de Java 1.0 et ArrayList la remplace dans la plupart des cas.

## Analogie

Une caisse où un verrou se ferme à chaque geste, même quand le vendeur est seul.

## En Java

```java
import java.util.*;
class Demo {
    void remplir() {
        Vector<String> noms = new Vector<>(); // méthodes synchronisées
        noms.add("Ada");
    }
}
```

## Pièges courants

- Choisir Vector par défaut : préférer ArrayList, sans verrou inutile.
- Croire une suite d'appels protégée : il faut synchroniser le bloc entier.

## À retenir

- ArrayList est le choix courant pour une liste.
- Un verrou par méthode ne protège pas une suite d'appels.
