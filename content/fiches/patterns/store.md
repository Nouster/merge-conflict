---
mot: "STORE"
titre: "Magasin d'état"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un store centralise l'état partagé."
    reponse: vrai
    explication: "Les vues s'y abonnent."
    phrase: "Une source unique de vérité."
  - affirmation: "Chaque vue doit garder sa copie de l'état global."
    reponse: faux
    explication: "Il y a une seule source."
    phrase: "Modifier l'état directement depuis une vue."
---

## Définition

Un **store** garde l'**état de l'application** en un seul endroit ; les vues le lisent et le changent par des actions.

## Analogie

Le tableau des scores que tout le stade consulte.

## En Java

```java
class Store {
    private int count;
    void dispatch(String action) { if (action.equals("add")) count++; }   // seule porte d'entrée
}
```

## Pièges courants

- Modifier l'état directement depuis une vue.
- Y mettre tout état, même local à un champ.

## À retenir

- Une source unique de vérité.
- On modifie par des actions.
