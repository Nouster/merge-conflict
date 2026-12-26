---
mot: "REDO"
titre: "Rétablir"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Command"
    url: https://refactoring.guru/fr/design-patterns/command
defis:
  - affirmation: "Le patron Command facilite l'annulation et le rétablissement."
    reponse: vrai
    explication: "Chaque action est un objet."
    phrase: "Deux piles : faites et défaites."
  - affirmation: "Rétablir annule la dernière action."
    reponse: faux
    explication: "C'est le rôle d'annuler."
    phrase: "Garder la pile de rétablissement après une nouvelle action."
---

## Définition

**Rétablir** (redo) rejoue une **commande annulée**. Il faut garder les commandes défaites.

## Analogie

Remettre le meuble qu'on venait de retirer de la pièce.

## En Java

```java
class History {
    private final java.util.Deque<Runnable> undone = new java.util.ArrayDeque<>();
    void redo() { if (!undone.isEmpty()) undone.pop().run(); }   // rejoue
}
```

## Pièges courants

- Garder la pile de rétablissement après une nouvelle action.
- Rejouer sans vérifier que la pile n'est pas vide.

## À retenir

- Deux piles : faites et défaites.
- Une nouvelle action vide les défaites.
