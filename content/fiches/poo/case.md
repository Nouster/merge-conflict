---
mot: CASE
titre: "Mot-clé case"
niveau: 1
voir_aussi: [SWITCH, BREAK]
docs:
  - titre: "The Java Tutorials – The switch Statement"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/switch.html
defis:
  - affirmation: "Avec `->`, un cas ne déborde pas sur le suivant."
    reponse: vrai
    explication: "C'est la forme moderne."
    phrase: "Un `case` par valeur."
  - affirmation: "Avec `:`, Java ajoute `break` tout seul."
    reponse: faux
    explication: "Sans `break`, l'exécution continue."
    phrase: "Oublier `break` avec la syntaxe `case x:` : l'exécution continue au cas suivant."
---

## Définition

`case` désigne **une valeur possible** dans un `switch`, avec le code à exécuter.

## Analogie

Les casiers d'un tri postal : chaque lettre va dans le sien.

## En Java

```java
class Exemple {
  void exemple() {
    int jour = 1;
    String nom = switch (jour) {
      case 1 -> "lundi"; // un cas
      default -> "autre";
    };
  }
}
```

## Pièges courants

- Oublier `break` avec la syntaxe `case x:` : l'exécution continue au cas suivant.
- Oublier le cas `default`.

## À retenir

- Un `case` par valeur.
- La flèche `->` évite le `break`.
