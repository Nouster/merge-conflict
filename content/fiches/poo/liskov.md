---
mot: LISKOV
titre: Principe de substitution de Liskov
niveau: 3
voir_aussi: [INHERITANCE, REDEFINITION, POLYMORPHISME, INTERFACE]
docs:
  - titre: Wikipédia – Principe de substitution de Liskov
    url: https://fr.wikipedia.org/wiki/Principe_de_substitution_de_Liskov
  - titre: Wikipédia – SOLID (informatique)
    url: https://fr.wikipedia.org/wiki/SOLID_(informatique)
defis:
  - affirmation: "Une fille peut redéfinir une méthode pour lancer `UnsupportedOperationException` sans violer Liskov."
    reponse: faux
    explication: "Elle ne respecte plus le contrat de la mère."
    phrase: "Redéfinir une méthode pour lancer `UnsupportedOperationException` : la fille ne respecte plus le contrat de la mère."
  - affirmation: "Des `instanceof` pour traiter une fille à part signalent une violation de Liskov."
    reponse: vrai
    explication: "La fille devrait être utilisable partout où la mère l'est."
    phrase: "Signe d'alerte : des `instanceof` pour traiter une fille à part."
---

## Définition

Le principe de substitution de Liskov (le **L de SOLID**) dit qu'un objet d'une classe fille doit **pouvoir remplacer un objet de la classe mère sans casser le programme**. Une fille peut ajouter des comportements, mais ne doit pas violer ce que la mère promet. Barbara Liskov l'a formulé en 1987 ; elle a reçu le prix Turing en 2008.

## Analogie

Un chauffeur remplaçant : s'il a le permis, on doit pouvoir lui confier le bus sans prévenir les passagers. S'il refuse de prendre les virages à gauche, ce n'est pas un vrai remplaçant.

## En Java

```java
interface Forme {
    double aire();
}

// ✗ Violation classique : un Carré « est un » Rectangle mathématiquement,
//   mais pas un remplaçant valable d'un Rectangle modifiable
class Rectangle {
    protected double largeur, hauteur;
    void setLargeur(double l) { largeur = l; }
    void setHauteur(double h) { hauteur = h; }
    double aire() { return largeur * hauteur; }
}

class Carre extends Rectangle {
    @Override void setLargeur(double l) { largeur = l; hauteur = l; }   // surprend l'appelant
    @Override void setHauteur(double h) { largeur = h; hauteur = h; }
}

// ✓ Mieux : deux types distincts derrière une abstraction commune
record RectangleFixe(double largeur, double hauteur) implements Forme {
    public double aire() { return largeur * hauteur; }
}

record CarreFixe(double cote) implements Forme {
    public double aire() { return cote * cote; }
}
```

## Pièges courants

- Redéfinir une méthode pour lancer `UnsupportedOperationException` : la fille ne respecte plus le contrat de la mère.
- Renforcer les conditions d'entrée (refuser des valeurs que la mère acceptait) ou affaiblir les garanties de sortie.
- Raisonner « est un » au sens de la vie réelle plutôt qu'au sens du **comportement attendu**.

## À retenir

- Une fille doit être utilisable partout où la mère l'est.
- Signe d'alerte : des `instanceof` pour traiter une fille à part.
- SOLID : Single responsibility, Open/closed, **Liskov**, Interface segregation, Dependency inversion.
