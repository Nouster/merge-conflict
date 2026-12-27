---
mot: CLASS
titre: "Classe"
niveau: 1
voir_aussi: [METHOD, PACKAGE, NAME, IMPORT]
docs:
  - titre: "Java Tutorials – Classes et objets"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/
defis:
  - affirmation: "Un objet est créé à partir d'une classe."
    reponse: vrai
    explication: "La classe est le modèle."
    phrase: "Une classe décrit, un objet existe."
  - affirmation: "La classe et l'objet sont la même chose."
    reponse: faux
    explication: "La classe est le modèle, l'objet l'exemplaire."
    phrase: "Confondre la classe (le modèle) et l'objet créé avec `new`."
---

## Définition

Une **classe** est **un modèle** qui regroupe des données (champs) et des actions (méthodes). En Java, les méthodes de test sont elles aussi rangées dans une classe.

## Analogie

Un moule à gâteaux : un seul moule, autant de gâteaux qu'on veut.

## En Java

```java
class Panier {            // le modèle
    private int total;

    void ajouter(int prix) {
        total += prix;
    }

    int total() { return total; }
}
```

## Pièges courants

- Confondre la classe (le modèle) et l'objet créé avec `new`.
- Mettre dans une seule classe de test des vérifications sans rapport.

## À retenir

- Une classe décrit, un objet existe.
- Une classe de test porte souvent le nom de la classe testée suivi de `Test`.
