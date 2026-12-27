---
mot: "PLAN"
titre: "Offre et planification"
niveau: 2
voir_aussi: [TEAM, ITERATION]
docs:
  - titre: "Documentation GitHub – Offre et planification"
    url: https://docs.github.com/en/get-started/learning-about-github/githubs-plans
defis:
  - affirmation: "Toutes les offres ont les mêmes fonctions."
    reponse: faux
    explication: "Certaines sont réservées."
    phrase: "Supposer qu'une règle existe sur toutes les offres."
  - affirmation: "Planifier précède souvent le code."
    reponse: vrai
    explication: "L'offre détermine certaines fonctions."
    phrase: "L'offre détermine certaines fonctions."
---

## Définition

Un **plan** est l'**offre** d'un compte, ou ce que l'équipe prévoit de faire.

## Analogie

La formule d'abonnement, ou la feuille de route.

## En pratique

```bash
gh api user --jq .plan.name
```

## Pièges courants

- Supposer qu'une règle existe sur toutes les offres.
- Coder un gros sujet sans le découper.

## À retenir

- L'offre détermine certaines fonctions.
- Un ticket peut porter le plan du travail.
