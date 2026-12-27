---
mot: "WIP"
titre: "Travail en cours"
niveau: 2
voir_aussi: [FOLLOWUP, DRAFT]
docs:
  - titre: "Documentation GitLab – Travail en cours"
    url: https://docs.gitlab.com/user/project/merge_requests/drafts/
defis:
  - affirmation: "Un commit WIP est ignoré par Git."
    reponse: faux
    explication: "C'est un commit comme un autre."
    phrase: "Fusionner des commits WIP dans la branche principale."
  - affirmation: "Un brouillon dit la même chose."
    reponse: vrai
    explication: "Il signale un travail inachevé."
    phrase: "Il signale un travail inachevé."
---

## Définition

**WIP** signale un **travail pas terminé**.

## Analogie

Le panneau « peinture fraîche ».

## En pratique

```bash
git commit -m "WIP: panier"
git stash push -m "wip panier"
```

## Pièges courants

- Fusionner des commits WIP dans la branche principale.
- Laisser un WIP des semaines.

## À retenir

- Il signale un travail inachevé.
- On nettoie avant de fusionner.
