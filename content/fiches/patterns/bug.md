---
mot: "BUG"
titre: "Bug"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un test qui échoue avant correction prouve qu'on traite le bon défaut."
    reponse: vrai
    explication: "Il devient un filet."
    phrase: "Reproduire avant de corriger."
  - affirmation: "Un bug corrigé n'a jamais besoin de test."
    reponse: faux
    explication: "Le test évite son retour."
    phrase: "Corriger le symptôme sans la cause."
---

## Définition

Un **bug** est un **défaut** : le programme ne fait pas ce qu'on attend.

## Analogie

Une erreur dans un itinéraire.

## En Java

```java
class Half {
    int half(int n) { return n / 2; }   // 5 donne 2 : est-ce attendu ?
}
```

## Pièges courants

- Corriger le symptôme sans la cause.
- Ne pas écrire de test reproduisant le défaut.

## À retenir

- Reproduire avant de corriger.
- Un test l'empêche de revenir.
