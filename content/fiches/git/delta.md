---
mot: "DELTA"
titre: "Delta"
niveau: 3
voir_aussi: [BASEOBJECT, PACKFILE]
docs:
  - titre: "Documentation Git – Delta"
    url: https://git-scm.com/docs/pack-heuristics
defis:
  - affirmation: "Un commit est un diff dans le modèle de Git."
    reponse: faux
    explication: "C'est un instantané."
    phrase: "Croire que les commits sont stockés en différences."
  - affirmation: "`gc` calcule les deltas."
    reponse: vrai
    explication: "Les deltas vivent dans les paquets."
    phrase: "Les deltas vivent dans les paquets."
---

## Définition

Un **delta** stocke un objet comme **différence avec un autre**.

## Analogie

Noter les retouches plutôt que recopier le tableau.

## En pratique

```bash
git count-objects -v
git gc
```

## Pièges courants

- Croire que les commits sont stockés en différences.
- Versionner de gros binaires qui se compressent mal.

## À retenir

- Les deltas vivent dans les paquets.
- Le modèle reste fait d'instantanés.
