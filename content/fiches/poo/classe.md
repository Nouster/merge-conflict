---
mot: CLASSE
titre: Classe
niveau: 1
voir_aussi: [OBJET, ATTRIBUT, METHODE, CONSTRUCTEUR]
docs:
  - titre: The Java Tutorials – Classes
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/classes.html
  - titre: The Java Tutorials – What Is a Class?
    url: https://docs.oracle.com/javase/tutorial/java/concepts/class.html
defis:
  - affirmation: "En Java, un fichier ne contient qu'une seule classe `public`, qui lui donne son nom."
    reponse: vrai
    explication: "Par exemple `CompteBancaire.java`."
    phrase: "En Java, un fichier ne peut contenir qu'une seule classe `public`, et le fichier doit porter son nom (`CompteBancaire.java`)."
  - affirmation: "La classe et l'objet sont deux mots pour la même chose."
    reponse: faux
    explication: "La classe est le modèle, l'objet un exemplaire créé avec `new`."
    phrase: "Confondre la classe (le modèle) et l'objet (un exemplaire créé avec `new`)."
---

## Définition

Une classe est un **modèle** qui décrit un type d'objet : les données qu'il contient (ses attributs) et ce qu'il sait faire (ses méthodes). À elle seule, elle ne fait rien : elle sert à fabriquer des objets. En Java, tout le code vit dans des classes.

## Analogie

Le plan d'architecte d'une maison : il décrit les pièces et les portes, mais on n'habite pas dans le plan. On habite dans les maisons construites à partir de lui.

## En Java

```java
class CompteBancaire {
    private final String titulaire;
    private double solde;

    CompteBancaire(String titulaire) {
        this.titulaire = titulaire;
    }

    void deposer(double montant) {
        if (montant <= 0) throw new IllegalArgumentException("Montant positif attendu");
        solde += montant;
    }

    double getSolde() {
        return solde;
    }
}
```

## Pièges courants

- Confondre la classe (le modèle) et l'objet (un exemplaire créé avec `new`).
- Écrire une « classe fourre-tout » qui fait tout : une classe doit avoir une seule responsabilité.
- En Java, un fichier ne peut contenir qu'une seule classe `public`, et le fichier doit porter son nom (`CompteBancaire.java`).

## À retenir

- Une classe = des attributs + des méthodes + des constructeurs.
- Par convention, son nom commence par une majuscule (`PascalCase`).
- On en fabrique des objets avec `new`.
