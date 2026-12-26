---
mot: STATIQUE
titre: static
niveau: 2
voir_aussi: [ATTRIBUTE, METHODE, INSTANCE, SINGLETON]
docs:
  - titre: The Java Tutorials – Understanding Class Members
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html
defis:
  - affirmation: "Une méthode `static` peut utiliser `this`."
    reponse: faux
    explication: "Il n'y a pas d'objet courant."
    phrase: "Utiliser `this` ou un attribut d'instance dans une méthode `static` : erreur de compilation."
  - affirmation: "Une méthode `static` ne se redéfinit pas : elle est masquée."
    reponse: vrai
    explication: "Elle n'est pas polymorphe."
    phrase: "Une méthode `static` ne se redéfinit pas : elle est masquée, pas polymorphe."
---

## Définition

Un membre `static` **appartient à la classe, pas à ses instances**. Un attribut `static` n'existe qu'en un seul exemplaire, partagé par tous les objets ; une méthode `static` s'appelle sur la classe (`Math.max(...)`) et n'a pas d'objet courant, donc pas de `this`.

## Analogie

Le tableau d'affichage d'une salle de classe : il n'y en a qu'un, tous les élèves le voient. Les cahiers, eux, sont propres à chaque élève.

## En Java

```java
class Convertisseur {
    static final double TAUX_TVA = 0.20;    // constante de classe

    private static int conversions = 0;     // partagé par tous

    static double ttc(double ht) {          // pas besoin d'objet
        conversions++;
        return ht * (1 + TAUX_TVA);
    }

    static int nombreConversions() {
        return conversions;
    }
}

// Convertisseur.ttc(100) → 120.0
```

## Pièges courants

- Utiliser `this` ou un attribut d'instance dans une méthode `static` : erreur de compilation.
- Abuser des attributs `static` modifiables : c'est un état global, difficile à tester et à faire évoluer.
- Une méthode `static` ne se redéfinit pas : elle est masquée, pas polymorphe.

## À retenir

- `static` = de classe, un seul exemplaire.
- Idéal pour les constantes (`static final`) et les utilitaires (`Math`, `Collections`).
- `public static void main(String[] args)` est `static` : aucun objet n'existe encore au démarrage.
