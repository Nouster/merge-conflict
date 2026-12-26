---
mot: "EXTRACT"
titre: "Extraire"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Extraire une méthode ne change pas le comportement."
    reponse: vrai
    explication: "C'est un refactoring."
    phrase: "Une méthode courte se lit mieux."
  - affirmation: "Extraire une méthode ajoute une fonctionnalité."
    reponse: faux
    explication: "Il réorganise."
    phrase: "Extraire des méthodes au nom vague."
---

## Définition

**Extraire** consiste à **sortir un bloc** dans une méthode ou une classe bien nommée.

## Analogie

Découper un long chapitre en sections titrées.

## En Java

```java
class Invoice {
    int total(int net) { return net + tax(net); }
    int tax(int net) { return net / 5; }   // bloc extrait
}
```

## Pièges courants

- Extraire des méthodes au nom vague.
- Extraire sans tests.

## À retenir

- Une méthode courte se lit mieux.
- Le nom remplace un commentaire.
