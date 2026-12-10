---
mot: HISTORIQUE
titre: Historique
niveau: 2
voir_aussi: [COMMANDE, ANNULER, MEMENTO, REFAIRE]
docs:
  - titre: Refactoring.Guru – Commande
    url: https://refactoring.guru/fr/design-patterns/command
defis:
  - affirmation: "Pour annuler, on retire la première commande de l'historique."
    reponse: faux
    explication: "On retire la dernière : c'est une pile."
    phrase: "Pour annuler, on reprend la dernière action : l'historique est une pile."
  - affirmation: "Un historique peut garder des commandes, des mementos ou des événements."
    reponse: vrai
    explication: "Selon le patron utilisé."
    phrase: "Un historique peut garder des commandes, des mementos ou des événements."
---

## Définition

Un **historique** garde la **trace** des actions passées, dans l'ordre. Pour annuler, on prend la **dernière** (c'est une **pile**). Il peut contenir des **commandes** (qu'on défait), des **mementos** (des états sauvegardés) ou des **événements** (en Event Sourcing).

## Analogie

Les traces de pas dans la neige : pour revenir, on repart de la dernière.

## En Java

```java
import java.util.ArrayDeque;
import java.util.Deque;

interface Action { void faire(); void defaire(); }

class Historique {
    private final Deque<Action> pile = new ArrayDeque<>();

    void executer(Action a) { a.faire(); pile.push(a); }

    void annuler() {
        if (!pile.isEmpty()) pile.pop().defaire();   // la dernière action d'abord
    }
}
```

## Pièges courants

- Annuler dans le mauvais ordre : on défait d'abord la dernière action.
- Laisser l'historique grossir sans limite.

## À retenir

- Pour annuler, on reprend la dernière action : l'historique est une pile.
- Un historique peut garder des commandes, des mementos ou des événements.
