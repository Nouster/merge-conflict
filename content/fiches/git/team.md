---
mot: "TEAM"
titre: "Équipe"
niveau: 2
voir_aussi: [ORG, ROLE]
docs:
  - titre: "Documentation GitHub – Équipe"
    url: https://docs.github.com/en/organizations/organizing-members-into-teams/about-teams
defis:
  - affirmation: "Une équipe peut exister sans organisation."
    reponse: faux
    explication: "Elle appartient à une organisation."
    phrase: "Gérer les droits personne par personne."
  - affirmation: "`CODEOWNERS` peut la citer."
    reponse: vrai
    explication: "On la mentionne d'un coup."
    phrase: "On la mentionne d'un coup."
---

## Définition

Une **team** est un **groupe de membres** d'une organisation, avec ses droits.

## Analogie

Le service d'une entreprise.

## En pratique

```bash
gh api orgs/exemple/teams
```

## Pièges courants

- Gérer les droits personne par personne.
- Créer une équipe par projet éphémère.

## À retenir

- On la mentionne d'un coup.
- Elle reçoit des droits sur des dépôts.
