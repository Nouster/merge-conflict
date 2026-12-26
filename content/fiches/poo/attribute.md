---
mot: ATTRIBUTE
titre: Attribut
niveau: 1
voir_aussi: [CLASSE, PRIVE, ACCESSEUR, STATIQUE, FINAL]
docs:
  - titre: The Java Tutorials – Declaring Member Variables
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/variables.html
defis:
  - affirmation: "Modifier un attribut `static` depuis un objet le modifie pour tous les objets."
    reponse: vrai
    explication: "Il est partagé par toute la classe."
    phrase: "Un attribut `static` est partagé par tous les objets : le modifier depuis un objet le modifie pour tous."
  - affirmation: "Les attributs sont `public` par défaut, et c'est la bonne pratique."
    reponse: faux
    explication: "On les déclare `private` pour garder l'objet cohérent."
    phrase: "`private` par défaut, `final` quand la valeur ne doit plus changer."
---

## Définition

Un attribut (on dit aussi **champ** ou variable d'instance) est une **donnée stockée dans chaque objet**. L'ensemble des valeurs des attributs forme l'**état** de l'objet. Contrairement aux variables locales, les attributs ont une valeur par défaut (`0`, `false`, `null`).

## Analogie

Les champs d'une fiche d'identité : nom, date de naissance, taille. Chaque personne a la même fiche, remplie avec ses propres valeurs.

## En Java

```java
class Etudiant {
    private final String nom;        // ne change plus après la construction
    private int creditsEcts;         // vaut 0 par défaut
    private static int nombreTotal;  // partagé par toute la classe

    Etudiant(String nom) {
        this.nom = nom;
        nombreTotal++;
    }

    void validerModule(int credits) {
        creditsEcts += credits;
    }
}
```

## Pièges courants

- Laisser les attributs `public` : n'importe quel code peut alors mettre l'objet dans un état incohérent. Les déclarer `private`.
- Confondre attribut (`this.nom`) et paramètre du même nom (`nom`) dans un constructeur.
- Un attribut `static` est partagé par tous les objets : le modifier depuis un objet le modifie pour tous.

## À retenir

- Attribut = état de l'objet, une valeur par objet.
- `private` par défaut, `final` quand la valeur ne doit plus changer.
- `static` : une seule valeur pour toute la classe.
