---
mot: "INVOKER"
titre: "Invocateur"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Command"
    url: https://refactoring.guru/fr/design-patterns/command
defis:
  - affirmation: "Un même bouton peut déclencher des commandes différentes."
    reponse: vrai
    explication: "On lui en donne une autre."
    phrase: "Il appelle `execute`."
  - affirmation: "L'invocateur contient la logique de chaque action."
    reponse: faux
    explication: "Elle est dans les commandes."
    phrase: "Mettre la logique dans le bouton."
---

## Définition

L'**invocateur** **déclenche une commande** sans savoir ce qu'elle fait.

## Analogie

Le serveur qui transmet le bon en cuisine.

## En Java

```java
class Button {
    private final Runnable command;
    Button(Runnable command) { this.command = command; }
    void click() { command.run(); }   // déclenche, sans détails
}
```

## Pièges courants

- Mettre la logique dans le bouton.
- Coupler l'invocateur au récepteur.

## À retenir

- Il appelle `execute`.
- Il peut recevoir n'importe quelle commande.
