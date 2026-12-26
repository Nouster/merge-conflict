---
mot: "SIMPLICITY"
titre: "Simplicité"
niveau: 1
voir_aussi: ["PATTERN", "CLASS"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un code simple se corrige plus vite."
    reponse: vrai
    explication: "Il y a moins à comprendre."
    phrase: "Moins de code, moins d'erreurs."
  - affirmation: "La simplicité exige beaucoup de couches."
    reponse: faux
    explication: "Elle en évite."
    phrase: "Ajouter de la généralité inutile."
---

## Définition

La **simplicité** : **le moins de pièces possible** pour répondre au besoin.

## Analogie

Une valise légère pour un week-end.

## En Java

```java
class Sum {
    int of(int a, int b) { return a + b; }   // rien de plus
}
```

## Pièges courants

- Ajouter de la généralité inutile.
- Confondre simple et facile.

## À retenir

- Moins de code, moins d'erreurs.
- KISS et YAGNI la défendent.
