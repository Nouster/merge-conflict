---
mot: COMPARABLE
titre: Comparable
niveau: 2
voir_aussi: [COMPARATOR, TREEMAP, EQUALS, INTERFACE]
docs:
  - titre: The Java Tutorials – Ordonner des objets
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/order.html
defis:
  - affirmation: "`Comparable` se définit à l'extérieur de la classe à comparer."
    reponse: faux
    explication: "La classe l'implémente elle-même : c'est `Comparator` qui est externe."
    phrase: "Soustraire les valeurs (`a - b`) : débordement possible, mieux vaut `Integer.compare`."
  - affirmation: "`compareTo` renvoie un entier négatif, nul ou positif."
    reponse: vrai
    explication: "Négatif : avant ; zéro : égal ; positif : après."
    phrase: "Pour d'autres ordres : `Comparator`."
---

## Définition

**`Comparable`** est l'interface qui donne à une classe un **ordre naturel**, grâce à une méthode **`compareTo`**. Les collections triées et `Collections.sort` s'en servent.

## Analogie

Un jeu de cartes : chaque carte sait déjà si elle bat une autre.

## En Java

```java
class Personne implements Comparable<Personne> {
    final String nom;
    final int age;
    Personne(String nom, int age) { this.nom = nom; this.age = age; }

    @Override
    public int compareTo(Personne autre) {
        return Integer.compare(this.age, autre.age);   // tri par âge
    }
}
```

## Pièges courants

- Soustraire les valeurs (`a - b`) : débordement possible, mieux vaut `Integer.compare`.
- Définir `compareTo` incohérent avec `equals` : surprises dans un `TreeSet`.

## À retenir

- Un seul ordre naturel par classe.
- Pour d'autres ordres : `Comparator`.
