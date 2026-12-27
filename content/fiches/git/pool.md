---
mot: "POOL"
titre: "Réserve de machines"
niveau: 2
voir_aussi: [RERUN, CANARY]
docs:
  - titre: "Documentation GitHub – Réserve de machines"
    url: https://docs.github.com/en/actions/concepts/runners/runner-groups
defis:
  - affirmation: "Chaque dépôt doit posséder sa propre machine."
    reponse: faux
    explication: "Des machines peuvent être partagées."
    phrase: "Réserver toutes les machines avec un seul workflow très large."
  - affirmation: "Un job attend si aucune machine n'est libre."
    reponse: vrai
    explication: "Un job prend une machine libre."
    phrase: "Un job prend une machine libre."
---

## Définition

Un **pool** est un **ensemble de machines** disponibles pour exécuter des jobs.

## Analogie

La file de taxis devant la gare.

## En pratique

```bash
gh api repos/ada/projet/actions/runners
```

## Pièges courants

- Réserver toutes les machines avec un seul workflow très large.
- Laisser une machine du pool sans mise à jour.

## À retenir

- Un job prend une machine libre.
- Des étiquettes orientent les jobs.
