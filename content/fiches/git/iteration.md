---
mot: "ITERATION"
titre: "Itération"
niveau: 2
voir_aussi: [DONE, CADENCE]
docs:
  - titre: "Documentation GitHub – Itération"
    url: https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-iteration-fields
defis:
  - affirmation: "Une itération n'a ni début ni fin."
    reponse: faux
    explication: "Elle a des dates."
    phrase: "Remplir l'itération au-delà de ce que l'équipe peut faire."
  - affirmation: "GitHub Projects a un champ dédié."
    reponse: vrai
    explication: "Les périodes se répètent."
    phrase: "Les périodes se répètent."
---

## Définition

Une **itération** est une **période courte et répétée** à laquelle on rattache du travail.

## Analogie

La semaine de cours, qui revient avec son programme.

## En pratique

```bash
gh project item-list 1 --owner @me
```

## Pièges courants

- Remplir l'itération au-delà de ce que l'équipe peut faire.
- Reporter sans fin les mêmes tickets.

## À retenir

- Les périodes se répètent.
- Un ticket peut y être rattaché.
