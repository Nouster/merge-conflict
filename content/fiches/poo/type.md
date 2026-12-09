---
mot: "TYPE"
titre: "Type"
niveau: 1
voir_aussi: ["VARIABLE", "INT", "STRING", "BOOLEEN"]
docs:
  - titre: The Java Tutorials – Types de données primitifs
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html
defis:
  - affirmation: "En Java, le type d'une variable peut changer pendant l'exécution."
    reponse: faux
    explication: "Il est fixé à la déclaration : seule la valeur change."
    phrase: "Croire qu'il peut changer en cours de route : il est fixé à la déclaration, seule la valeur évolue."
  - affirmation: "`String` et `int` sont deux types différents."
    reponse: vrai
    explication: "Le premier est une classe, le second un type primitif."
    phrase: "Deux familles : primitifs (`int`, `boolean`…) et objets (`String`, `Chat`…)."
---

## Définition

Le **type** dit quelles valeurs une variable peut contenir et ce qu'on peut en faire : entier, texte, vrai ou faux, objet. Java **vérifie les types à la compilation** : une erreur se voit avant l'exécution.

## Analogie

Le gabarit d'un casier : un casier à chaussures n'accepte pas un parapluie.

## En Java

```java
class Demo {
    void exemple() {
        int age = 36;          // type primitif
        String nom = "Ada";    // type objet
        // int erreur = "trente";  // refusé : types incompatibles
    }
}
```

## Pièges courants

- Croire qu'il peut changer en cours de route : il est fixé à la déclaration, seule la valeur évolue.
- Écrire `int age = "trente";` : le compilateur refuse, la valeur n'a pas le bon type.

## À retenir

- Fixé à la déclaration.
- Deux familles : primitifs (`int`, `boolean`…) et objets (`String`, `Chat`…).
