---
mot: "PREDICATE"
titre: "Prédicat"
niveau: 2
voir_aussi: ["ORIGIN", "ACCEPT", "PARSER"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "Les prédicats se combinent avec `and` et `or`."
    reponse: vrai
    explication: "Sans `if` imbriqués."
    phrase: "`and`, `or`, `negate`."
  - affirmation: "Un prédicat renvoie n'importe quel type."
    reponse: faux
    explication: "Un booléen."
    phrase: "Y faire des effets de bord."
---

## Définition

Un **prédicat** répond **vrai ou faux** à partir d'une valeur.

## Analogie

Le videur : entre ou n'entre pas.

## En Java

```java
class Filter {
    java.util.function.Predicate<String> empty = String::isEmpty;   // vrai ou faux
}
```

## Pièges courants

- Y faire des effets de bord.
- Composer sans parenthèses claires.

## À retenir

- `and`, `or`, `negate`.
- `filter` l'attend.
