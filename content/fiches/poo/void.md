---
mot: VOID
titre: void
niveau: 1
voir_aussi: [METHODE, RETURN, CONSTRUCTEUR]
docs:
  - titre: Tutoriel Java (Oracle) – Defining Methods
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "Un constructeur n'a aucun type de retour, même pas `void`."
    reponse: vrai
    explication: "Avec `void`, ce serait une méthode."
    phrase: "Croire qu'un constructeur est `void` : il n'a aucun type de retour."
  - affirmation: "On peut utiliser le résultat d'une méthode `void` dans un calcul."
    reponse: faux
    explication: "Elle ne renvoie rien : ça ne compile pas."
    phrase: "Utiliser le résultat d'une méthode `void` dans un calcul : ça ne compile pas."
---

## Définition

**`void`** indique qu'une méthode **ne renvoie rien** : elle agit (afficher, modifier un attribut), sans produire de valeur.

## Analogie

Poster une lettre : l'action est faite, mais on ne reçoit rien en retour au guichet.

## En Java

```java
class Compteur {
    private int valeur;

    void incrementer() {   // agit, ne renvoie rien
        valeur++;
    }

    int valeur() {         // renvoie un int
        return valeur;
    }
}
```

## Pièges courants

- Utiliser le résultat d'une méthode `void` dans un calcul : ça ne compile pas.
- Croire qu'un constructeur est `void` : il n'a aucun type de retour.

## À retenir

- Ne renvoie rien.
- Pour les méthodes qui agissent.
