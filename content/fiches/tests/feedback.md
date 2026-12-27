---
mot: FEEDBACK
titre: Boucle de feedback
niveau: 2
voir_aussi: [TDD, UNIT, AUTOMATE, REPORT]
docs:
  - titre: Jest – CLI options
    url: https://jestjs.io/docs/cli
defis:
  - affirmation: "Un verdict n'est utile que s'il est fiable."
    reponse: vrai
    explication: "Un test instable finit par être ignoré."
    phrase: "Un verdict n'est utile que s'il est fiable."
  - affirmation: "Lancer les tests en fin de journée suffit à retrouver facilement la cause d'un échec."
    reponse: faux
    explication: "Trop de changements se sont accumulés."
    phrase: "Ne lancer les tests qu'en fin de journée : la cause est plus dure à trouver."
---

## Définition

Le **feedback** est le **retour que l'on reçoit sur son travail**, ici le verdict des tests. **Plus il est rapide et précis**, plus une erreur est facile à relier à la modification qui l'a causée.

## Analogie

Un GPS qui signale l'erreur au carrefour, et non à l'arrivée.

## En pratique

```bash
jest --watch      # relance les tests liés aux fichiers modifiés
jest --bail       # s'arrête au premier échec
```

## Pièges courants

- Ne lancer les tests qu'en fin de journée : la cause est plus dure à trouver.
- Tolérer des tests instables : leur verdict n'est plus cru.

## À retenir

- Un retour rapide coûte moins cher à exploiter.
- Un verdict n'est utile que s'il est fiable.
