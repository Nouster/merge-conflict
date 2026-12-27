---
mot: PRIMITIVE
titre: Type primitif
niveau: 2
voir_aussi: [TYPE, INT, BOOLEAN, REFERENCE]
docs:
  - titre: The Java Tutorials – Types de données primitifs
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html
defis:
  - affirmation: "`String` est un type primitif."
    reponse: faux
    explication: "C'est une classe : les primitifs sont au nombre de huit, dont `int` et `boolean`."
    phrase: "Croire que `String` en est un : il s'écrit avec une majuscule, c'est une classe."
  - affirmation: "Une variable primitive ne peut pas valoir `null`."
    reponse: vrai
    explication: "Elle contient directement une valeur, pas une référence."
    phrase: "Jamais `null`."
---

## Définition

Un **type primitif** est un type **de base** du langage (`int`, `double`, `boolean`, `char`…). Il stocke **directement la valeur**, sans objet ni méthodes. Java en compte **huit**.

## Analogie

Une pièce de monnaie : la valeur est dans la pièce, pas dans un papier qui renvoie ailleurs.

## En Java

```java
class Demo {
    void exemple() {
        int age = 36;
        double prix = 9.99;
        boolean actif = true;
        char lettre = 'A';
        // int vide = null;      // refusé : un primitif n'a pas de null
    }
}
```

## Pièges courants

- Croire que `String` en est un : il s'écrit avec une majuscule, c'est une classe.
- Oublier que `==` compare les valeurs pour les primitifs, mais les références pour les objets.

## À retenir

- Huit types, en minuscules.
- Jamais `null`.
