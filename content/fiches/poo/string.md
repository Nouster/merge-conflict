---
mot: "STRING"
titre: "String"
niveau: 1
voir_aussi: ["TYPE", "VARIABLE", "NULL"]
docs:
  - titre: The Java Tutorials – Strings
    url: https://docs.oracle.com/javase/tutorial/java/data/strings.html
defis:
  - affirmation: "On compare deux textes avec `==`."
    reponse: faux
    explication: "`==` compare les adresses ; pour comparer le contenu, on utilise `equals`."
    phrase: "Comparer deux textes avec `==` : on compare des adresses, pas le contenu ; il faut `equals`."
  - affirmation: "Une String est immuable : `texte.toUpperCase()` ne modifie pas `texte`."
    reponse: vrai
    explication: "Elle renvoie une nouvelle chaîne."
    phrase: "Immuable : chaque opération en renvoie une nouvelle."
---

## Définition

Une **String** est un objet qui représente un **texte**. Elle s'écrit entre guillemets doubles. Une fois créée, elle **ne change plus** : chaque opération en renvoie une nouvelle.

## Analogie

Un texte gravé sur une plaque : pour le modifier, on grave une autre plaque.

## En Java

```java
class Demo {
    void exemple() {
        String nom = "Ada";
        String majuscules = nom.toUpperCase();   // "ADA"
        boolean idem = nom.equals("Ada");        // true
    }
}
```

## Pièges courants

- Comparer deux textes avec `==` : on compare des adresses, pas le contenu ; il faut `equals`.
- Attendre que `nom.toUpperCase()` change `nom` : elle renvoie une nouvelle chaîne.

## À retenir

- Un texte entre guillemets doubles.
- Immuable : chaque opération en renvoie une nouvelle.
