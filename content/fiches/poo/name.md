---
mot: NAME
titre: "Nom (identifiant)"
niveau: 1
voir_aussi: [KEYWORD, VARIABLE]
docs:
  - titre: "The Java Tutorials – Variables"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html
defis:
  - affirmation: "Java distingue majuscules et minuscules."
    reponse: vrai
    explication: "`age` et `Age` sont différents."
    phrase: "`camelCase` pour les variables."
  - affirmation: "`class` est un bon nom de variable."
    reponse: faux
    explication: "C'est un mot réservé."
    phrase: "Utiliser des noms d'une lettre hors des petites boucles."
---

## Définition

Un nom identifie une variable, une méthode ou une classe : **bien nommer**, c'est dire à quoi sert l'élément. Sur un `enum`, `name()` renvoie le **nom exact** de la constante.

## Analogie

L'étiquette d'un bocal : sans elle, on ouvre pour savoir.

## En Java

```java
class Exemple {
  void exemple() {
    int ageJoueur = 30; // nom parlant
    int a = 30;         // nom obscur
  }
}
```

## Pièges courants

- Utiliser des noms d'une lettre hors des petites boucles.
- Prendre un mot réservé comme nom : cela ne compile pas.

## À retenir

- `camelCase` pour les variables.
- `PascalCase` pour les classes.
