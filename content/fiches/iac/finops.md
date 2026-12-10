---
mot: FINOPS
titre: FinOps
niveau: 3
voir_aussi: [FACTURE, INFRACOST, TAGGING]
docs:
  - titre: FinOps Foundation – Qu'est-ce que le FinOps
    url: https://www.finops.org/introduction/what-is-finops/
defis:
  - affirmation: "Le FinOps est le travail du service comptable seul."
    reponse: faux
    explication: "Finance et ingénieurs ensemble."
    phrase: "Couper des coûts sans prévenir les équipes : une ressource utile disparaît."
  - affirmation: "Le FinOps rend chaque équipe responsable de ce qu'elle dépense."
    reponse: vrai
    explication: "Visibilité puis action."
    phrase: "Chaque équipe devient responsable de sa dépense."
---

## Définition

Le **FinOps** réunit **finance et ingénieurs** pour piloter la dépense cloud. Trois temps : **rendre visible** (tags, tableaux par équipe), **optimiser** (machines trop grandes, ressources oubliées), puis **piloter** (budgets, prévisions).

## Analogie

Un budget familial partagé : chacun voit ce qu'il dépense et ajuste.

## En pratique

```bash
# Coût du mois en cours, par équipe
aws ce get-cost-and-usage \
  --time-period Start=2026-12-01,End=2026-12-10 \
  --granularity MONTHLY --metrics UnblendedCost \
  --group-by Type=TAG,Key=equipe
```

## Pièges courants

- Couper des coûts sans prévenir les équipes : une ressource utile disparaît.
- Regarder la facture globale sans la répartir : personne ne se sent concerné.

## À retenir

- Le FinOps réunit finance et ingénieurs.
- Chaque équipe devient responsable de sa dépense.
