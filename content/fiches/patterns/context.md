---
mot: "CONTEXT"
titre: "Contexte"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "BREAKER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Le contexte garde l'état courant et le remplace."
    reponse: vrai
    explication: "Sans `if`."
    phrase: "Le client voit le contexte."
  - affirmation: "Le client appelle les états directement."
    reponse: faux
    explication: "Le contexte."
    phrase: "Laisser le contexte tester l'état."
---

## Définition

Le **contexte** utilise une **stratégie ou un état** et délègue.

## Analogie

La voiture qui change de mode de conduite.

## En Java

```java
interface State { void handle(); }
class Context {
    State state;
    void request() { state.handle(); }   // délègue
}
```

## Pièges courants

- Laisser le contexte tester l'état.
- Exposer les états au client.

## À retenir

- Le client voit le contexte.
- L'état fait le travail.
