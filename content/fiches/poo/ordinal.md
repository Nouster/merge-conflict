---
mot: ORDINAL
titre: "Ordinal d'un enum"
niveau: 2
voir_aussi: [ENUM, INDEX]
docs:
  - titre: "The Java Tutorials – Class Members"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html
defis:
  - affirmation: "La première constante a l'ordinal 0."
    reponse: vrai
    explication: "Le compte commence à zéro."
    phrase: "Il dépend de l'ordre d'écriture."
  - affirmation: "L'ordinal est stable si on ajoute des constantes."
    reponse: faux
    explication: "Insérer une constante décale les suivantes."
    phrase: "L'enregistrer en base : un ajout décale les valeurs."
---

## Définition

`ordinal()` donne la **position d'une constante** dans son `enum`, à partir de 0.

## Analogie

Le rang d'arrivée dans une liste.

## En Java

```java
enum Jour { LUNDI, MARDI }
class Demo { int r = Jour.MARDI.ordinal(); } // 1
```

## Pièges courants

- L'enregistrer en base : un ajout décale les valeurs.
- S'en servir pour comparer une logique métier.

## À retenir

- Il dépend de l'ordre d'écriture.
- Préférer un champ explicite.
