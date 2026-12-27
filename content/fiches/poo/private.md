---
mot: PRIVATE
titre: private
niveau: 1
voir_aussi: [PROTECTED, ENCAPSULATION, ACCESSEUR, ATTRIBUTE]
docs:
  - titre: The Java Tutorials – Controlling Access to Members of a Class
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html
defis:
  - affirmation: "`private` est une protection de sécurité impossible à contourner."
    reponse: faux
    explication: "C'est une règle de conception, contournable par réflexion."
    phrase: "Penser que `private` est une sécurité : c'est une règle de conception, contournable par réflexion."
  - affirmation: "Des attributs `private` avec un setter sans contrôle pour chacun n'encapsulent presque rien."
    reponse: vrai
    explication: "L'encapsulation n'est que de façade."
    phrase: "Mettre des attributs `private` puis un getter **et un setter** pour chacun sans contrôle : l'encapsulation n'est que de façade."
---

## Définition

`private` est le niveau de visibilité le plus restreint : un membre privé n'est **accessible que depuis l'intérieur de sa propre classe**. C'est l'outil principal de l'encapsulation : l'état de l'objet ne peut être modifié que par ses propres méthodes, qui garantissent sa cohérence.

## Analogie

Le carnet de santé : seul le médecin traitant y écrit. Les autres demandent l'information, ils ne modifient pas le carnet eux-mêmes.

## En Java

```java
class Compte {
    private double solde;               // inaccessible depuis l'extérieur

    void retirer(double montant) {
        if (montant > solde) throw new IllegalStateException("Solde insuffisant");
        solde -= montant;
    }

    double getSolde() {
        return solde;
    }

    private boolean estADecouvert() {   // méthode interne
        return solde < 0;
    }
}

// compte.solde = 1_000_000;  → ne compile pas
```

## Pièges courants

- Mettre des attributs `private` puis un getter **et un setter** pour chacun sans contrôle : l'encapsulation n'est que de façade.
- Penser que `private` est une sécurité : c'est une règle de conception, contournable par réflexion.

## À retenir

- Ordre de visibilité : `private` < (aucun, le package) < `protected` < `public`.
- Attributs `private` par défaut.
- En Python, rien n'est vraiment privé : le préfixe `_` est une convention.
