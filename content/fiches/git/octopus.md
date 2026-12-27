---
mot: "OCTOPUS"
titre: "Fusion octopus"
niveau: 3
voir_aussi: [ORT, REBASE]
docs:
  - titre: "Documentation Git – Fusion octopus"
    url: https://git-scm.com/docs/git-merge-strategies
defis:
  - affirmation: "Octopus règle les conflits mieux qu'ort."
    reponse: faux
    explication: "Elle abandonne s'il faut résoudre."
    phrase: "La tenter avec des branches en conflit."
  - affirmation: "C'est la stratégie par défaut à plus de deux têtes."
    reponse: vrai
    explication: "Le commit a plus de deux parents."
    phrase: "Le commit a plus de deux parents."
---

## Définition

La stratégie **octopus** **fusionne plusieurs branches** en un seul commit.

## Analogie

Plusieurs rivières qui se rejoignent au même point.

## En pratique

```bash
git merge a b c
```

## Pièges courants

- La tenter avec des branches en conflit.
- En abuser et rendre le graphe illisible.

## À retenir

- Le commit a plus de deux parents.
- Elle refuse les conflits complexes.
