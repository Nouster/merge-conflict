---
mot: "WALK"
titre: "Parcours des commits"
niveau: 3
voir_aussi: [TOPO, LOOSE]
docs:
  - titre: "Documentation Git – Parcours des commits"
    url: https://git-scm.com/docs/git-rev-list
defis:
  - affirmation: "Le parcours visite tous les objets du dépôt."
    reponse: faux
    explication: "Seulement ceux atteints."
    phrase: "Parcourir tout l'historique quand un intervalle suffit."
  - affirmation: "Le commit-graph l'accélère."
    reponse: vrai
    explication: "Il suit les parents."
    phrase: "Il suit les parents."
---

## Définition

Le **walk** est le **parcours des commits** de parent en parent.

## Analogie

Remonter une rivière vers sa source.

## En pratique

```bash
git rev-list --count HEAD
git log --walk-reflogs
```

## Pièges courants

- Parcourir tout l'historique quand un intervalle suffit.
- Croire que les branches non atteintes sont visitées.

## À retenir

- Il suit les parents.
- Des bornes le limitent.
