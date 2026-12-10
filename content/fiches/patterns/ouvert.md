---
mot: OUVERT
titre: Ouvert/fermé
niveau: 2
voir_aussi: [SOLID, DECORATEUR, STRATEGIE]
docs:
  - titre: Wikipédia – Principe ouvert/fermé
    url: https://fr.wikipedia.org/wiki/Principe_ouvert/ferm%C3%A9
defis:
  - affirmation: "Ouvert/fermé interdit toute modification d'une classe, même pour corriger un bug."
    reponse: faux
    explication: "Il vise les ajouts de comportement, pas les corrections."
    phrase: "Croire qu'on ne doit jamais modifier une classe, même pour corriger un bug."
  - affirmation: "Le Décorateur respecte ouvert/fermé : on ajoute une option sans modifier la classe."
    reponse: vrai
    explication: "On écrit une nouvelle enveloppe."
    phrase: "Décorateur et Stratégie ajoutent un comportement sans modifier la classe."
---

## Définition

Le principe **ouvert/fermé** (le O de SOLID) : une classe est **ouverte à l'extension** (on peut lui ajouter des comportements) mais **fermée à la modification** (on n'a pas à changer son code pour ça). Décorateur et Stratégie le mettent en œuvre.

## Analogie

Une multiprise : on branche un appareil de plus sans refaire l'installation électrique.

## En Java

```java
interface Boisson { double prix(); }

class Cafe implements Boisson { public double prix() { return 1.5; } }

// Ajouter « lait » ne modifie pas Cafe : on étend par une nouvelle classe
class AvecLait implements Boisson {
    private final Boisson base;
    AvecLait(Boisson base) { this.base = base; }
    public double prix() { return base.prix() + 0.3; }
}
```

## Pièges courants

- Croire qu'on ne doit jamais modifier une classe, même pour corriger un bug.
- Rendre tout extensible « au cas où » : on prévoit les points d'extension là où ça change vraiment.

## À retenir

- Ouvert à l'extension, fermé à la modification.
- Décorateur et Stratégie ajoutent un comportement sans modifier la classe.
