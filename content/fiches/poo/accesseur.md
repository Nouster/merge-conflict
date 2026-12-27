---
mot: ACCESSEUR
titre: Accesseur (getter)
niveau: 2
voir_aussi: [PRIVATE, ENCAPSULATION, ATTRIBUTE]
docs:
  - titre: Wikipédia – Mutator method
    url: https://en.wikipedia.org/wiki/Mutator_method
  - titre: Java Language Updates – Record Classes
    url: https://docs.oracle.com/en/java/javase/17/language/records.html
defis:
  - affirmation: "Un getter qui renvoie la liste interne permet à l'appelant de la modifier."
    reponse: vrai
    explication: "Il faut renvoyer une copie."
    phrase: "Renvoyer une collection interne depuis un getter : l'appelant peut la modifier. Renvoyer une copie."
  - affirmation: "Les accesseurs d'un `record` s'appellent `getNom()`."
    reponse: faux
    explication: "Ils portent le nom du champ : `nom()`."
    phrase: "Les accesseurs d'un `record` s'appellent `nom()`, pas `getNom()`."
---

## Définition

Un accesseur (*getter*) est une méthode qui **donne la valeur d'un attribut privé** sans exposer l'attribut lui-même. Son partenaire, le **mutateur** (*setter*), modifie la valeur en vérifiant qu'elle est valide. Ensemble, ils contrôlent l'accès à l'état de l'objet.

## Analogie

Le guichet d'une banque : on ne se sert pas dans le coffre, on demande au guichetier, qui vérifie la demande.

## En Java

```java
class Produit {
    private final String nom;
    private double prix;

    Produit(String nom, double prix) {
        this.nom = nom;
        setPrix(prix);
    }

    String getNom() {               // accesseur
        return nom;
    }

    double getPrix() {
        return prix;
    }

    void setPrix(double prix) {     // mutateur, avec contrôle
        if (prix < 0) throw new IllegalArgumentException("Prix négatif");
        this.prix = prix;
    }
}

// Java 16+ : un record génère les accesseurs tout seul
record Article(String nom, double prix) { }
```

## Pièges courants

- Générer un getter et un setter pour **chaque** attribut sans réfléchir : l'objet redevient un simple sac de données modifiable de partout.
- Renvoyer une collection interne depuis un getter : l'appelant peut la modifier. Renvoyer une copie.
- Les accesseurs d'un `record` s'appellent `nom()`, pas `getNom()`.

## À retenir

- Getter = lire, setter = modifier en contrôlant.
- Pas de setter pour ce qui ne doit pas changer (`final`).
- Les `record` (Java 16+) sont parfaits pour les objets de données immuables.
