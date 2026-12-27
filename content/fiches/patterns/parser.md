---
mot: "PARSER"
titre: "Analyseur"
niveau: 2
voir_aussi: ["ORIGIN", "ACCEPT", "PREDICATE"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "L'analyseur construit une structure puis on l'évalue."
    reponse: vrai
    explication: "Deux étapes."
    phrase: "Entrée, arbre."
  - affirmation: "Un parser exécute toujours le texte reçu."
    reponse: faux
    explication: "Il l'analyse."
    phrase: "Analyser avec des regex une grammaire imbriquée."
---

## Définition

Un **analyseur** (parser) **transforme un texte en structure**.

## Analogie

Lire une phrase et en tirer la grammaire.

## En Java

```java
class Parser {
    int number(String s) { return Integer.parseInt(s.trim()); }   // texte → valeur
}
```

## Pièges courants

- Analyser avec des regex une grammaire imbriquée.
- Faire confiance à l'entrée.

## À retenir

- Entrée, arbre.
- Rejeter le mal formé.
