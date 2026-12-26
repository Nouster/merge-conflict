---
mot: "PATCH"
titre: "Rustine"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un test de non-régression accompagne un bon correctif."
    reponse: vrai
    explication: "Il évite le retour du bug."
    phrase: "Un patch cible un défaut."
  - affirmation: "Un patch remplace toute l'application."
    reponse: faux
    explication: "Il est ciblé."
    phrase: "Empiler des rustines sans traiter la cause."
---

## Définition

Un **patch** est une **petite correction** appliquée à un code existant.

## Analogie

La rustine sur une chambre à air.

## En Java

```java
class Price {
    int of(int quantity) { return Math.max(0, quantity) * 3; }   // correctif ciblé
}
```

## Pièges courants

- Empiler des rustines sans traiter la cause.
- Livrer un correctif sans test.

## À retenir

- Un patch cible un défaut.
- La cause mérite un test.
