---
mot: REFAIRE
titre: Refaire (Ctrl+Y)
niveau: 2
voir_aussi: [ANNULER, HISTORIQUE, COMMANDE, MEMENTO]
docs:
  - titre: Refactoring.Guru – Commande
    url: https://refactoring.guru/fr/design-patterns/command
defis:
  - affirmation: "Après une annulation, on peut toujours refaire, même si on a fait une nouvelle action entre-temps."
    reponse: faux
    explication: "Une nouvelle action vide la pile « à refaire »."
    phrase: "Une nouvelle action vide la pile « à refaire »."
  - affirmation: "Refaire utilise une deuxième pile, remplie par les annulations."
    reponse: vrai
    explication: "Annuler y pousse, refaire en reprend."
    phrase: "Refaire utilise une deuxième pile, remplie par les annulations."
---

## Définition

**Refaire** rejoue une action qu'on vient d'**annuler**. On garde pour cela une **deuxième pile** : chaque annulation y range l'action défaite, et refaire la reprend. Avec le Memento, refaire revient à restaurer l'état qu'on vient de quitter.

## Analogie

Revenir en avant dans l'historique du navigateur, après être revenu en arrière.

## En Java

```java
import java.util.ArrayDeque;
import java.util.Deque;

interface Action { void faire(); void defaire(); }

class Editeur {
    private final Deque<Action> faites = new ArrayDeque<>();
    private final Deque<Action> defaites = new ArrayDeque<>();

    void executer(Action a) { a.faire(); faites.push(a); defaites.clear(); }   // nouvelle action : on vide « à refaire »
    void annuler() { if (!faites.isEmpty()) { Action a = faites.pop(); a.defaire(); defaites.push(a); } }
    void refaire() { if (!defaites.isEmpty()) { Action a = defaites.pop(); a.faire(); faites.push(a); } }
}
```

## Pièges courants

- Oublier de vider la pile « à refaire » après une nouvelle action.
- Refaire une action qui n'avait pas été annulée.

## À retenir

- Refaire utilise une deuxième pile, remplie par les annulations.
- Une nouvelle action vide la pile « à refaire ».
