---
mot: FINAL
titre: final
niveau: 1
voir_aussi: [INHERITANCE, REDEFINITION, ATTRIBUTE, STATIQUE]
docs:
  - titre: The Java Tutorials – Writing Final Classes and Methods
    url: https://docs.oracle.com/javase/tutorial/java/IandI/final.html
defis:
  - affirmation: "Une référence `final` vers une liste empêche d'ajouter des éléments à la liste."
    reponse: faux
    explication: "Seule la référence est figée, pas le contenu."
    phrase: "Une référence `final` vers une liste n'empêche pas de modifier la liste : seule la référence est figée."
  - affirmation: "Une méthode `final` ne peut pas être redéfinie."
    reponse: vrai
    explication: "Une classe `final` n'a pas de fille, une variable `final` une seule affectation."
    phrase: "Classe `final` : pas de fille ; méthode `final` : pas de redéfinition ; variable `final` : une seule affectation."
---

## Définition

`final` signifie « **ne peut plus changer** ». Sur une **classe** : personne ne peut en hériter. Sur une **méthode** : elle ne peut pas être redéfinie. Sur une **variable ou un attribut** : on ne peut l'affecter qu'une seule fois.

## Analogie

Un document signé et tamponné : on peut le lire autant qu'on veut, mais plus le modifier.

## En Java

```java
final class Montant {                     // aucune classe ne peut en hériter
    private final long centimes;          // affecté une seule fois

    Montant(long centimes) {
        this.centimes = centimes;
    }

    Montant ajouter(Montant autre) {      // renvoie un NOUVEL objet
        return new Montant(centimes + autre.centimes);
    }

    long centimes() {
        return centimes;
    }
}

class Facturation {
    static final double TVA = 0.20;       // constante

    final String reference() {            // ne peut pas être redéfinie
        return "FAC-" + System.currentTimeMillis();
    }
}
```

## Pièges courants

- Une référence `final` vers une liste n'empêche pas de modifier la liste : seule la référence est figée.
- `String`, `Integer` et les `record` sont déjà immuables et `final`.

## À retenir

- Classe `final` : pas de fille ; méthode `final` : pas de redéfinition ; variable `final` : une seule affectation.
- `static final` = constante (`MAJUSCULES_AVEC_TIRETS`).
- En Kotlin, les classes sont finales par défaut (`open` pour autoriser l'héritage).
