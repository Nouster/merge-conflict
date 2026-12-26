---
mot: "CHAIN"
titre: "Chaîne"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Chain Of Responsibility"
    url: https://refactoring.guru/fr/design-patterns/chain-of-responsibility
defis:
  - affirmation: "Un maillon peut arrêter la demande au lieu de la passer."
    reponse: vrai
    explication: "C'est son choix."
    phrase: "L'émetteur ignore qui répondra."
  - affirmation: "Tous les maillons doivent traiter chaque demande."
    reponse: faux
    explication: "La demande peut s'arrêter."
    phrase: "Oublier le cas où personne ne traite la demande."
---

## Définition

Une **chaîne** passe une demande **de maillon en maillon** jusqu'à ce que l'un la traite.

## Analogie

Un standard qui transfère l'appel au service suivant.

## En Java

```java
abstract class Link {
    Link next;
    void handle(int level) { if (next != null) next.handle(level); }   // passe au suivant
}
```

## Pièges courants

- Oublier le cas où personne ne traite la demande.
- Créer une boucle entre maillons.

## À retenir

- L'émetteur ignore qui répondra.
- On recompose la chaîne à volonté.
