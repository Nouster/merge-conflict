---
mot: TESTABLE
titre: Testabilité
niveau: 3
voir_aussi: [COUPLAGE, INTERFACE, FABRIQUE, SINGLETON]
docs:
  - titre: Wikipédia – Testabilité du logiciel
    url: https://fr.wikipedia.org/wiki/Testabilit%C3%A9
defis:
  - affirmation: "Un code qui appelle `new` partout est facile à tester."
    reponse: faux
    explication: "Il est difficile à isoler : on ne peut pas remplacer ses dépendances."
    phrase: "Créer ses dépendances avec `new` dans la méthode : impossible de les remplacer dans un test."
  - affirmation: "Dépendre d'une interface facilite les tests."
    reponse: vrai
    explication: "On peut la remplacer par une fausse implémentation."
    phrase: "Interfaces et couplage faible."
---

## Définition

La **testabilité** est la **facilité avec laquelle on peut tester un code isolément**, sans base de données ni réseau. Elle vient d'un **couplage faible** : on **injecte** les dépendances, on dépend d'**interfaces**.

## Analogie

Une pièce détachée : si on peut la monter seule sur un banc d'essai, on peut la vérifier.

## En Java

```java
interface Horloge {
    long maintenant();
}

class Facture {
    private final Horloge horloge;

    Facture(Horloge horloge) {            // dépendance injectée
        this.horloge = horloge;
    }

    boolean enRetard(long echeance) {
        return horloge.maintenant() > echeance;   // testable avec une fausse horloge
    }
}
```

## Pièges courants

- Créer ses dépendances avec `new` dans la méthode : impossible de les remplacer dans un test.
- S'appuyer sur un singleton global : les tests s'influencent entre eux.

## À retenir

- On injecte, on ne fabrique pas.
- Interfaces et couplage faible.
