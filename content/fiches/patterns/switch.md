---
mot: "SWITCH"
titre: "switch"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "La syntaxe `->` évite les oublis de `break`."
    reponse: vrai
    explication: "Chaque branche est autonome."
    phrase: "Un `switch` isolé est légitime."
  - affirmation: "Tout `switch` est une erreur de conception."
    reponse: faux
    explication: "Un seul usage local est correct."
    phrase: "Recopier le même `switch` à cinq endroits."
---

## Définition

`switch` choisit une **branche selon une valeur**. Répété partout sur un type, il signale un polymorphisme manqué.

## Analogie

Un aiguillage de train à plusieurs voies.

## En Java

```java
class Menu {
    String label(int code) {
        return switch (code) { case 1 -> "Ouvrir"; default -> "Quitter"; };   // une branche
    }
}
```

## Pièges courants

- Recopier le même `switch` à cinq endroits.
- Oublier le cas par défaut.

## À retenir

- Un `switch` isolé est légitime.
- Répété, il appelle le polymorphisme.
